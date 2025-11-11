from flask import Blueprint, request, jsonify
from src.models.user import db
from src.models.conversation import Conversation, Message
from datetime import datetime

conversations_bp = Blueprint('conversations', __name__)

@conversations_bp.route('/conversations', methods=['GET'])
def get_conversations():
    """Obter todas as conversas"""
    try:
        agent_id = request.args.get('agent_id', type=int)
        status = request.args.get('status', 'all')
        
        query = Conversation.query
        
        if agent_id:
            query = query.filter_by(assigned_agent_id=agent_id)
        
        if status != 'all':
            query = query.filter_by(status=status)
        
        conversations = query.order_by(Conversation.updated_at.desc()).all()
        
        return jsonify({
            'success': True,
            'conversations': [conv.to_dict() for conv in conversations]
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@conversations_bp.route('/conversations', methods=['POST'])
def create_conversation():
    """Criar nova conversa"""
    try:
        data = request.get_json()
        
        conversation = Conversation(
            patient_name=data['patient_name'],
            patient_phone=data.get('patient_phone'),
            patient_email=data.get('patient_email'),
            channel=data['channel'],
            status='open'
        )
        
        db.session.add(conversation)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'conversation': conversation.to_dict()
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@conversations_bp.route('/conversations/<int:conversation_id>', methods=['GET'])
def get_conversation(conversation_id):
    """Obter conversa específica com mensagens"""
    try:
        conversation = Conversation.query.get_or_404(conversation_id)
        
        conversation_data = conversation.to_dict()
        conversation_data['messages'] = [msg.to_dict() for msg in conversation.messages]
        
        return jsonify({
            'success': True,
            'conversation': conversation_data
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@conversations_bp.route('/conversations/<int:conversation_id>/assign', methods=['POST'])
def assign_conversation(conversation_id):
    """Atribuir conversa a um atendente"""
    try:
        data = request.get_json()
        agent_id = data['agent_id']
        
        conversation = Conversation.query.get_or_404(conversation_id)
        conversation.assigned_agent_id = agent_id
        conversation.status = 'in_progress'
        conversation.updated_at = datetime.utcnow()
        
        db.session.commit()
        
        return jsonify({
            'success': True,
            'conversation': conversation.to_dict()
        })
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@conversations_bp.route('/conversations/<int:conversation_id>/messages', methods=['POST'])
def send_message():
    """Enviar mensagem em uma conversa"""
    try:
        data = request.get_json()
        conversation_id = data['conversation_id']
        
        message = Message(
            conversation_id=conversation_id,
            sender_type=data['sender_type'],
            sender_name=data['sender_name'],
            content=data['content']
        )
        
        # Atualizar timestamp da conversa
        conversation = Conversation.query.get(conversation_id)
        if conversation:
            conversation.updated_at = datetime.utcnow()
        
        db.session.add(message)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': message.to_dict()
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@conversations_bp.route('/conversations/<int:conversation_id>/close', methods=['POST'])
def close_conversation(conversation_id):
    """Fechar conversa"""
    try:
        conversation = Conversation.query.get_or_404(conversation_id)
        conversation.status = 'closed'
        conversation.updated_at = datetime.utcnow()
        
        db.session.commit()
        
        return jsonify({
            'success': True,
            'conversation': conversation.to_dict()
        })
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

