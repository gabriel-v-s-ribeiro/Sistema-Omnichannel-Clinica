import { useState, useEffect } from 'react'
import { 
  Users, 
  Search, 
  Filter, 
  MoreVertical,
  Clock,
  MessageSquare,
  CheckCircle,
  Circle
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const Agents = () => {
  const [agents, setAgents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simular carregamento de dados dos atendentes
    setTimeout(() => {
      setAgents([
        {
          id: 1,
          name: 'Ana Silva',
          email: 'ana@clinica.com',
          status: 'online',
          total_conversations: 245,
          closed_conversations: 230,
          resolution_rate: 93.9,
          avg_response_time: '2.1h',
          current_conversations: 8,
          last_activity: '2024-01-15T10:30:00'
        },
        {
          id: 2,
          name: 'Carlos Santos',
          email: 'carlos@clinica.com',
          status: 'busy',
          total_conversations: 198,
          closed_conversations: 185,
          resolution_rate: 93.4,
          avg_response_time: '3.2h',
          current_conversations: 12,
          last_activity: '2024-01-15T10:25:00'
        },
        {
          id: 3,
          name: 'Maria Oliveira',
          email: 'maria@clinica.com',
          status: 'online',
          total_conversations: 167,
          closed_conversations: 158,
          resolution_rate: 94.6,
          avg_response_time: '2.8h',
          current_conversations: 5,
          last_activity: '2024-01-15T10:35:00'
        },
        {
          id: 4,
          name: 'Pedro Costa',
          email: 'pedro@clinica.com',
          status: 'offline',
          total_conversations: 134,
          closed_conversations: 125,
          resolution_rate: 93.3,
          avg_response_time: '2.5h',
          current_conversations: 0,
          last_activity: '2024-01-14T18:00:00'
        },
        {
          id: 5,
          name: 'Lucia Ferreira',
          email: 'lucia@clinica.com',
          status: 'online',
          total_conversations: 189,
          closed_conversations: 175,
          resolution_rate: 92.6,
          avg_response_time: '3.1h',
          current_conversations: 7,
          last_activity: '2024-01-15T10:28:00'
        }
      ])
      setLoading(false)
    }, 1000)
  }, [])

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'bg-green-100 text-green-800'
      case 'busy': return 'bg-yellow-100 text-yellow-800'
      case 'offline': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'online': return 'Online'
      case 'busy': return 'Ocupado'
      case 'offline': return 'Offline'
      default: return status
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'online': return <Circle className="h-3 w-3 fill-green-500 text-green-500" />
      case 'busy': return <Circle className="h-3 w-3 fill-yellow-500 text-yellow-500" />
      case 'offline': return <Circle className="h-3 w-3 fill-gray-400 text-gray-400" />
      default: return <Circle className="h-3 w-3 fill-gray-400 text-gray-400" />
    }
  }

  const formatLastActivity = (timestamp) => {
    const now = new Date()
    const activity = new Date(timestamp)
    const diffInMinutes = Math.floor((now - activity) / (1000 * 60))
    
    if (diffInMinutes < 1) return 'Agora'
    if (diffInMinutes < 60) return `${diffInMinutes}min atrás`
    
    const diffInHours = Math.floor(diffInMinutes / 60)
    if (diffInHours < 24) return `${diffInHours}h atrás`
    
    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays}d atrás`
  }

  // Calcular estatísticas gerais
  const totalAgents = agents.length
  const onlineAgents = agents.filter(agent => agent.status === 'online').length
  const busyAgents = agents.filter(agent => agent.status === 'busy').length
  const totalActiveConversations = agents.reduce((sum, agent) => sum + agent.current_conversations, 0)

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Atendentes</h1>
        <div className="animate-pulse">
          <div className="h-96 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Atendentes</h1>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input placeholder="Buscar atendentes..." className="pl-10 w-64" />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filtros
          </Button>
        </div>
      </div>

      {/* Estatísticas Gerais */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Atendentes</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAgents}</div>
            <p className="text-xs text-muted-foreground">Equipe completa</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Online</CardTitle>
            <Circle className="h-4 w-4 fill-green-500 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{onlineAgents}</div>
            <p className="text-xs text-muted-foreground">Disponíveis agora</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ocupados</CardTitle>
            <Circle className="h-4 w-4 fill-yellow-500 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{busyAgents}</div>
            <p className="text-xs text-muted-foreground">Em atendimento</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversas Ativas</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalActiveConversations}</div>
            <p className="text-xs text-muted-foreground">Em andamento</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabela de Atendentes */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Atendentes</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Atendente</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Conversas Ativas</TableHead>
                <TableHead>Total de Conversas</TableHead>
                <TableHead>Taxa de Resolução</TableHead>
                <TableHead>Tempo Médio</TableHead>
                <TableHead>Última Atividade</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {agents.map((agent) => (
                <TableRow key={agent.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{agent.name}</div>
                      <div className="text-sm text-gray-500">{agent.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(agent.status)}
                      <Badge className={`${getStatusColor(agent.status)} border-0`}>
                        {getStatusText(agent.status)}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <MessageSquare className="h-4 w-4 text-blue-600" />
                      <span className="font-medium">{agent.current_conversations}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-center">
                      <div className="font-medium">{agent.total_conversations}</div>
                      <div className="text-sm text-gray-500">
                        {agent.closed_conversations} finalizadas
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="font-medium">{agent.resolution_rate}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <span>{agent.avg_response_time}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-500">
                      {formatLastActivity(agent.last_activity)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export default Agents

