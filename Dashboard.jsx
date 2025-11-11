import { useState, useEffect } from 'react'
import { 
  MessageSquare, 
  Clock, 
  TrendingUp, 
  Users,
  Phone,
  Mail,
  MessageCircle,
  Instagram
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

const Dashboard = () => {
  const [metrics, setMetrics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simular carregamento de dados
    setTimeout(() => {
      setMetrics({
        total_conversations: 3250,
        avg_response_time: '2.5h',
        conversion_rate: 18.7,
        conversations_by_status: {
          open: 45,
          in_progress: 128,
          closed: 3077
        },
        conversations_by_channel: {
          whatsapp: 1200,
          messenger: 800,
          email: 650,
          instagram: 400,
          telefone: 200
        },
        agent_performance: [
          { name: 'Ana Silva', total_conversations: 245, avg_resolution_time: 2.1 },
          { name: 'Carlos Santos', total_conversations: 198, avg_resolution_time: 3.2 },
          { name: 'Maria Oliveira', total_conversations: 167, avg_resolution_time: 2.8 }
        ]
      })
      setLoading(false)
    }, 1000)
  }, [])

  const channelData = metrics ? [
    { name: 'WhatsApp', value: metrics.conversations_by_channel.whatsapp, icon: MessageCircle },
    { name: 'Messenger', value: metrics.conversations_by_channel.messenger, icon: MessageSquare },
    { name: 'Email', value: metrics.conversations_by_channel.email, icon: Mail },
    { name: 'Instagram', value: metrics.conversations_by_channel.instagram, icon: Instagram },
    { name: 'Telefone', value: metrics.conversations_by_channel.telefone, icon: Phone }
  ] : []

  const performanceData = metrics ? metrics.agent_performance.map(agent => ({
    name: agent.name.split(' ')[0],
    conversas: agent.total_conversations,
    tempo: agent.avg_resolution_time
  })) : []

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      
      {/* Métricas principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Conversas</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.total_conversations.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Últimos 30 dias</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tempo Médio de Resposta</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.avg_response_time}</div>
            <p className="text-xs text-muted-foreground">Média geral</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Conversão</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.conversion_rate}%</div>
            <p className="text-xs text-muted-foreground">Consultas agendadas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Atendentes Online</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">De 8 total</p>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance dos Atendentes */}
        <Card>
          <CardHeader>
            <CardTitle>Performance dos Atendentes</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="conversas" fill="#2E86AB" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Conversas por Canal */}
        <Card>
          <CardHeader>
            <CardTitle>Conversas por Canal</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {channelData.map((channel) => {
                const Icon = channel.icon
                const percentage = (channel.value / metrics.total_conversations * 100).toFixed(1)
                return (
                  <div key={channel.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Icon className="h-5 w-5 text-blue-600" />
                      <span className="font-medium">{channel.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{channel.value}</div>
                      <div className="text-sm text-gray-500">{percentage}%</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Status das Conversas */}
      <Card>
        <CardHeader>
          <CardTitle>Status das Conversas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">{metrics.conversations_by_status.open}</div>
              <div className="text-sm text-yellow-700">Em Aberto</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{metrics.conversations_by_status.in_progress}</div>
              <div className="text-sm text-blue-700">Em Andamento</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{metrics.conversations_by_status.closed}</div>
              <div className="text-sm text-green-700">Finalizadas</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Dashboard

