import os
import sys
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from src.models.user import db, User
from src.models.conversation import Conversation, Message
from src.main import app
from datetime import datetime, timedelta
import random

def seed_database():
    with app.app_context():
        # Limpar dados existentes
        db.drop_all()
        db.create_all()
        
        # Criar usuários (atendentes e gerentes)
        users = [
            User(name='Ana Silva', username='ana.silva', email='ana@clinica.com', role='agent'),
            User(name='Carlos Santos', username='carlos.santos', email='carlos@clinica.com', role='agent'),
            User(name='Maria Oliveira', username='maria.oliveira', email='maria@clinica.com', role='agent'),
            User(name='Dr. João Pereira', username='joao.pereira', email='joao@clinica.com', role='manager'),
            User(name='Dra. Fernanda Costa', username='fernanda.costa', email='fernanda@clinica.com', role='manager')
        ]
        
        for user in users:
            db.session.add(user)
        
        db.session.commit()
        
        # Criar conversas de exemplo
        channels = ['whatsapp', 'messenger', 'email', 'instagram', 'telefone']
        statuses = ['open', 'in_progress', 'closed']
        patient_names = [
            'João Silva', 'Maria Santos', 'Pedro Oliveira', 'Ana Costa', 'Carlos Ferreira',
            'Lucia Almeida', 'Roberto Lima', 'Fernanda Rocha', 'Paulo Mendes', 'Juliana Barbosa'
        ]
        
        conversations = []
        for i in range(20):
            # Criar conversa
            conv = Conversation(
                patient_name=random.choice(patient_names),
                patient_phone=f'(11) 9{random.randint(1000, 9999)}-{random.randint(1000, 9999)}',
                patient_email=f'paciente{i+1}@email.com',
                channel=random.choice(channels),
                status=random.choice(statuses),
                assigned_agent_id=random.choice([1, 2, 3]) if random.random() > 0.3 else None,
                created_at=datetime.utcnow() - timedelta(days=random.randint(0, 30))
            )
            conversations.append(conv)
            db.session.add(conv)
        
        db.session.commit()
        
        # Criar mensagens para as conversas
        message_templates = [
            "Olá, gostaria de agendar uma consulta",
            "Preciso de informações sobre exames",
            "Minha consulta é amanhã, posso confirmar?",
            "Gostaria de remarcar minha consulta",
            "Tenho dúvidas sobre o resultado do exame",
            "Qual o horário de funcionamento da clínica?",
            "Aceita meu convênio médico?",
            "Preciso de uma segunda via do atestado"
        ]
        
        agent_responses = [
            "Olá! Claro, posso ajudar com o agendamento. Qual especialidade você precisa?",
            "Vou verificar as informações sobre os exames para você.",
            "Sim, sua consulta está confirmada para amanhã às 14h.",
            "Sem problemas, vou verificar a disponibilidade para remarcar.",
            "Vou solicitar que o médico entre em contato sobre o resultado.",
            "Funcionamos de segunda a sexta das 8h às 18h.",
            "Sim, trabalhamos com diversos convênios. Qual o seu?",
            "Vou providenciar a segunda via do atestado."
        ]
        
        for conv in conversations:
            # Adicionar mensagem inicial do paciente
            initial_msg = Message(
                conversation_id=conv.id,
                sender_type='patient',
                sender_name=conv.patient_name,
                content=random.choice(message_templates),
                timestamp=conv.created_at + timedelta(minutes=1)
            )
            db.session.add(initial_msg)
            
            # Se a conversa tem atendente, adicionar resposta
            if conv.assigned_agent_id and conv.status != 'open':
                agent = User.query.get(conv.assigned_agent_id)
                response_msg = Message(
                    conversation_id=conv.id,
                    sender_type='agent',
                    sender_name=agent.name,
                    content=random.choice(agent_responses),
                    timestamp=conv.created_at + timedelta(minutes=random.randint(5, 30))
                )
                db.session.add(response_msg)
        
        db.session.commit()
        print("Banco de dados populado com dados de exemplo!")

if __name__ == '__main__':
    seed_database()

