from flask import Blueprint, request, jsonify
from src.models.user import db, User
from src.models.conversation import Conversation, Message
from sqlalchemy import func, and_
from datetime import datetime, timedelta

analytics_bp = Blueprint('analytics', __name__)

@analytics_bp.route('/analytics/dashboard', methods=['GET'])
def get_dashboard_metrics():
    """Obter métricas principais para o dashboard do gerente"""
    try:
        # Período para análise (últimos 30 dias por padrão)
        days = request.args.get('days', 30, type=int)
        start_date = datetime.utcnow() - timedelta(days=days)
        
        # Total de conversas
        total_conversations = Conversation.query.filter(
            Conversation.created_at >= start_date
        ).count()
        
        # Conversas por status
        conversations_by_status = db.session.query(
            Conversation.status,
            func.count(Conversation.id)
        ).filter(
            Conversation.created_at >= start_date
        ).group_by(Conversation.status).all()
        
        # Tempo médio de resposta (simulado)
        avg_response_time = "2.5h"
        
        # Taxa de conversão (simulado)
        conversion_rate = 18.7
        
        # Conversas por canal
        conversations_by_channel = db.session.query(
            Conversation.channel,
            func.count(Conversation.id)
        ).filter(
            Conversation.created_at >= start_date
        ).group_by(Conversation.channel).all()
        
        # Performance dos atendentes
        agent_performance = db.session.query(
            User.name,
            func.count(Conversation.id).label('total_conversations'),
            func.avg(func.julianday(Conversation.updated_at) - func.julianday(Conversation.created_at)).label('avg_resolution_time')
        ).join(
            Conversation, User.id == Conversation.assigned_agent_id
        ).filter(
            Conversation.created_at >= start_date,
            User.role == 'agent'
        ).group_by(User.id, User.name).all()
        
        return jsonify({
            'success': True,
            'metrics': {
                'total_conversations': total_conversations,
                'avg_response_time': avg_response_time,
                'conversion_rate': conversion_rate,
                'conversations_by_status': dict(conversations_by_status),
                'conversations_by_channel': dict(conversations_by_channel),
                'agent_performance': [
                    {
                        'name': perf[0],
                        'total_conversations': perf[1],
                        'avg_resolution_time': round(perf[2] * 24, 2) if perf[2] else 0  # Converter para horas
                    }
                    for perf in agent_performance
                ]
            }
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@analytics_bp.route('/analytics/agents', methods=['GET'])
def get_agent_analytics():
    """Obter analytics detalhados dos atendentes"""
    try:
        days = request.args.get('days', 30, type=int)
        start_date = datetime.utcnow() - timedelta(days=days)
        
        agents = User.query.filter_by(role='agent').all()
        agent_data = []
        
        for agent in agents:
            # Conversas atribuídas ao agente
            agent_conversations = Conversation.query.filter(
                and_(
                    Conversation.assigned_agent_id == agent.id,
                    Conversation.created_at >= start_date
                )
            ).all()
            
            # Métricas do agente
            total_conversations = len(agent_conversations)
            closed_conversations = len([c for c in agent_conversations if c.status == 'closed'])
            resolution_rate = (closed_conversations / total_conversations * 100) if total_conversations > 0 else 0
            
            # Status atual (simulado)
            status = 'online' if agent.id % 2 == 0 else 'busy'
            
            agent_data.append({
                'id': agent.id,
                'name': agent.name,
                'email': agent.email,
                'status': status,
                'total_conversations': total_conversations,
                'closed_conversations': closed_conversations,
                'resolution_rate': round(resolution_rate, 1),
                'avg_response_time': f"{2 + (agent.id % 3)}h"  # Simulado
            })
        
        return jsonify({
            'success': True,
            'agents': agent_data
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@analytics_bp.route('/analytics/queue', methods=['GET'])
def get_queue_status():
    """Obter status da fila de atendimento"""
    try:
        # Conversas em aberto (não atribuídas)
        open_conversations = Conversation.query.filter_by(
            status='open',
            assigned_agent_id=None
        ).count()
        
        # Conversas em andamento
        in_progress_conversations = Conversation.query.filter_by(
            status='in_progress'
        ).count()
        
        # Tempo médio de espera (simulado)
        avg_wait_time = "15min"
        
        # Distribuição por canal na fila
        queue_by_channel = db.session.query(
            Conversation.channel,
            func.count(Conversation.id)
        ).filter(
            Conversation.status == 'open',
            Conversation.assigned_agent_id.is_(None)
        ).group_by(Conversation.channel).all()
        
        return jsonify({
            'success': True,
            'queue_status': {
                'open_conversations': open_conversations,
                'in_progress_conversations': in_progress_conversations,
                'avg_wait_time': avg_wait_time,
                'queue_by_channel': dict(queue_by_channel)
            }
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

