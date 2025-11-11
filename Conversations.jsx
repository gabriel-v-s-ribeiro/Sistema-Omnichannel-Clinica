import { useState, useEffect } from 'react'
import { 
  Search, 
  Filter, 
  MessageSquare, 
  Phone, 
  Mail, 
  MessageCircle,
  Instagram,
  Clock,
  User,
  Send
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

const Conversations = () => {
  const [conversations, setConversations] = useState([])
  const [selectedConversation, setSelectedConversation] = useState(null)
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simular carregamento de conversas
    setTimeout(() => {
      setConversations([
        {
          id: 1,
          patient_name: 'Maria Santos',
          patient_phone: '(11) 99999-1234',
          channel: 'whatsapp',
          status: 'open',
          created_at: '2024-01-15T10:30:00',
          updated_at: '2024-01-15T10:35:00',
          last_message: {
            content: 'Olá, gostaria de agendar uma consulta com cardiologista',
            sender_type: 'patient',
            timestamp: '2024-01-15T10:35:00'
          },
          messages: [
            {
              id: 1,
              content: 'Olá, gostaria de agendar uma consulta com cardiologista',
              sender_type: 'patient',
              sender_name: 'Maria Santos',
              timestamp: '2024-01-15T10:35:00'
            }
          ]
        },
        {
          id: 2,
          patient_name: 'João Silva',
          patient_phone: '(11) 98888-5678',
          channel: 'messenger',
          status: 'in_progress',
          assigned_agent_name: 'Ana Silva',
          created_at: '2024-01-15T09:15:00',
          updated_at: '2024-01-15T10:20:00',
          last_message: {
            content: 'Perfeito! Sua consulta está agendada para amanhã às 14h.',
            sender_type: 'agent',
            timestamp: '2024-01-15T10:20:00'
          },
          messages: [
            {
              id: 1,
              content: 'Preciso remarcar minha consulta de amanhã',
              sender_type: 'patient',
              sender_name: 'João Silva',
              timestamp: '2024-01-15T09:15:00'
            },
            {
              id: 2,
              content: 'Olá João! Claro, posso ajudar. Qual horário seria melhor para você?',
              sender_type: 'agent',
              sender_name: 'Ana Silva',
              timestamp: '2024-01-15T09:18:00'
            },
            {
              id: 3,
              content: 'Seria possível às 14h?',
              sender_type: 'patient',
              sender_name: 'João Silva',
              timestamp: '2024-01-15T09:25:00'
            },
            {
              id: 4,
              content: 'Perfeito! Sua consulta está agendada para amanhã às 14h.',
              sender_type: 'agent',
              sender_name: 'Ana Silva',
              timestamp: '2024-01-15T10:20:00'
            }
          ]
        },
        {
          id: 3,
          patient_name: 'Pedro Oliveira',
          patient_email: 'pedro@email.com',
          channel: 'email',
          status: 'closed',
          assigned_agent_name: 'Carlos Santos',
          created_at: '2024-01-14T16:45:00',
          updated_at: '2024-01-14T17:30:00',
          last_message: {
            content: 'Obrigado pelo atendimento!',
            sender_type: 'patient',
            timestamp: '2024-01-14T17:30:00'
          },
          messages: [
            {
              id: 1,
              content: 'Gostaria de informações sobre exames de sangue',
              sender_type: 'patient',
              sender_name: 'Pedro Oliveira',
              timestamp: '2024-01-14T16:45:00'
            },
            {
              id: 2,
              content: 'Olá Pedro! Os exames de sangue devem ser feitos em jejum de 12h. Posso agendar para você?',
              sender_type: 'agent',
              sender_name: 'Carlos Santos',
              timestamp: '2024-01-14T16:50:00'
            },
            {
              id: 3,
              content: 'Sim, por favor. Qual o primeiro horário disponível?',
              sender_type: 'patient',
              sender_name: 'Pedro Oliveira',
              timestamp: '2024-01-14T17:00:00'
            },
            {
              id: 4,
              content: 'Tenho disponibilidade para amanhã às 7h. Confirmo?',
              sender_type: 'agent',
              sender_name: 'Carlos Santos',
              timestamp: '2024-01-14T17:05:00'
            },
            {
              id: 5,
              content: 'Perfeito! Obrigado pelo atendimento!',
              sender_type: 'patient',
              sender_name: 'Pedro Oliveira',
              timestamp: '2024-01-14T17:30:00'
            }
          ]
        }
      ])
      setLoading(false)
    }, 1000)
  }, [])

  const getChannelIcon = (channel) => {
    switch (channel) {
      case 'whatsapp': return MessageCircle
      case 'messenger': return MessageSquare
      case 'email': return Mail
      case 'instagram': return Instagram
      case 'telefone': return Phone
      default: return MessageSquare
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'bg-yellow-100 text-yellow-800'
      case 'in_progress': return 'bg-blue-100 text-blue-800'
      case 'closed': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'open': return 'Aberto'
      case 'in_progress': return 'Em Andamento'
      case 'closed': return 'Finalizado'
      default: return status
    }
  }

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return

    const message = {
      id: selectedConversation.messages.length + 1,
      content: newMessage,
      sender_type: 'agent',
      sender_name: 'Ana Silva',
      timestamp: new Date().toISOString()
    }

    setConversations(prev => prev.map(conv => 
      conv.id === selectedConversation.id 
        ? { ...conv, messages: [...conv.messages, message] }
        : conv
    ))

    setSelectedConversation(prev => ({
      ...prev,
      messages: [...prev.messages, message]
    }))

    setNewMessage('')
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Conversas</h1>
        <div className="animate-pulse">
          <div className="h-96 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Conversas</h1>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input placeholder="Buscar conversas..." className="pl-10 w-64" />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filtros
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
        {/* Lista de Conversas */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Caixa de Entrada</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-1 max-h-[calc(100vh-300px)] overflow-y-auto">
              {conversations.map((conversation) => {
                const ChannelIcon = getChannelIcon(conversation.channel)
                return (
                  <div
                    key={conversation.id}
                    className={`p-4 cursor-pointer border-b hover:bg-gray-50 transition-colors ${
                      selectedConversation?.id === conversation.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                    }`}
                    onClick={() => setSelectedConversation(conversation)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <ChannelIcon className="h-5 w-5 text-blue-600 mt-1" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h3 className="font-medium text-gray-900 truncate">
                              {conversation.patient_name}
                            </h3>
                            <Badge className={`text-xs ${getStatusColor(conversation.status)}`}>
                              {getStatusText(conversation.status)}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-500 truncate mt-1">
                            {conversation.last_message?.content}
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs text-gray-400">
                              {formatTime(conversation.updated_at)}
                            </span>
                            {conversation.assigned_agent_name && (
                              <span className="text-xs text-blue-600">
                                {conversation.assigned_agent_name}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Área de Conversa */}
        <Card className="lg:col-span-2">
          {selectedConversation ? (
            <>
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <User className="h-8 w-8 text-gray-400" />
                    <div>
                      <h2 className="font-semibold text-gray-900">
                        {selectedConversation.patient_name}
                      </h2>
                      <p className="text-sm text-gray-500">
                        {selectedConversation.patient_phone || selectedConversation.patient_email}
                      </p>
                    </div>
                  </div>
                  <Badge className={getStatusColor(selectedConversation.status)}>
                    {getStatusText(selectedConversation.status)}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="p-0 flex flex-col h-[calc(100vh-400px)]">
                {/* Mensagens */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {selectedConversation.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender_type === 'agent' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          message.sender_type === 'agent'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <p className={`text-xs mt-1 ${
                          message.sender_type === 'agent' ? 'text-blue-100' : 'text-gray-500'
                        }`}>
                          {formatTime(message.timestamp)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input de mensagem */}
                {selectedConversation.status !== 'closed' && (
                  <div className="border-t p-4">
                    <div className="flex items-center space-x-2">
                      <Input
                        placeholder="Digite sua mensagem..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        className="flex-1"
                      />
                      <Button onClick={handleSendMessage} size="sm">
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </>
          ) : (
            <CardContent className="flex items-center justify-center h-full">
              <div className="text-center text-gray-500">
                <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Selecione uma conversa para começar</p>
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  )
}

export default Conversations

