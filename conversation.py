from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
from src.models.user import db

class Conversation(db.Model):
    __tablename__ = 'conversations'
    
    id = db.Column(db.Integer, primary_key=True)
    patient_name = db.Column(db.String(100), nullable=False)
    patient_phone = db.Column(db.String(20), nullable=True)
    patient_email = db.Column(db.String(100), nullable=True)
    channel = db.Column(db.String(50), nullable=False)  # whatsapp, messenger, email, etc.
    status = db.Column(db.String(20), default='open')  # open, in_progress, closed
    assigned_agent_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relacionamentos
    messages = db.relationship('Message', backref='conversation', lazy=True, cascade='all, delete-orphan')
    assigned_agent = db.relationship('User', backref='assigned_conversations')
    
    def to_dict(self):
        return {
            'id': self.id,
            'patient_name': self.patient_name,
            'patient_phone': self.patient_phone,
            'patient_email': self.patient_email,
            'channel': self.channel,
            'status': self.status,
            'assigned_agent_id': self.assigned_agent_id,
            'assigned_agent_name': self.assigned_agent.name if self.assigned_agent else None,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat(),
            'last_message': self.messages[-1].to_dict() if self.messages else None
        }

class Message(db.Model):
    __tablename__ = 'messages'
    
    id = db.Column(db.Integer, primary_key=True)
    conversation_id = db.Column(db.Integer, db.ForeignKey('conversations.id'), nullable=False)
    sender_type = db.Column(db.String(20), nullable=False)  # patient, agent
    sender_name = db.Column(db.String(100), nullable=False)
    content = db.Column(db.Text, nullable=False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'conversation_id': self.conversation_id,
            'sender_type': self.sender_type,
            'sender_name': self.sender_name,
            'content': self.content,
            'timestamp': self.timestamp.isoformat()
        }

