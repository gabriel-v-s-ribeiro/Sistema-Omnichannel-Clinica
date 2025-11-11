import { useState } from 'react'
import { 
  Settings as SettingsIcon, 
  Bell, 
  Users, 
  MessageSquare, 
  Shield,
  Save,
  Eye,
  EyeOff
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const Settings = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [settings, setSettings] = useState({
    // Configurações gerais
    clinicName: 'Clínica Médica São Paulo',
    clinicEmail: 'contato@clinica.com',
    clinicPhone: '(11) 3333-4444',
    
    // Configurações de notificação
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    
    // Configurações de atendimento
    autoAssignment: true,
    maxConversationsPerAgent: 10,
    responseTimeLimit: 30,
    
    // Configurações de integração
    whatsappToken: '',
    messengerToken: '',
    emailProvider: 'gmail',
    
    // Mensagens automáticas
    welcomeMessage: 'Olá! Bem-vindo à nossa clínica. Como posso ajudá-lo hoje?',
    awayMessage: 'No momento não temos atendentes disponíveis. Deixe sua mensagem que retornaremos em breve.',
    
    // Configurações de segurança
    sessionTimeout: 60,
    requireTwoFactor: false,
    passwordPolicy: 'medium'
  })

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handleSave = () => {
    // Simular salvamento
    alert('Configurações salvas com sucesso!')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Configurações</h1>
        <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
          <Save className="h-4 w-4 mr-2" />
          Salvar Alterações
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Configurações Gerais */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <SettingsIcon className="h-5 w-5" />
              <span>Configurações Gerais</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="clinicName">Nome da Clínica</Label>
              <Input
                id="clinicName"
                value={settings.clinicName}
                onChange={(e) => handleSettingChange('clinicName', e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="clinicEmail">E-mail da Clínica</Label>
              <Input
                id="clinicEmail"
                type="email"
                value={settings.clinicEmail}
                onChange={(e) => handleSettingChange('clinicEmail', e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="clinicPhone">Telefone da Clínica</Label>
              <Input
                id="clinicPhone"
                value={settings.clinicPhone}
                onChange={(e) => handleSettingChange('clinicPhone', e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Configurações de Notificação */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bell className="h-5 w-5" />
              <span>Notificações</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Notificações por E-mail</Label>
                <p className="text-sm text-gray-500">Receber alertas por e-mail</p>
              </div>
              <Switch
                checked={settings.emailNotifications}
                onCheckedChange={(checked) => handleSettingChange('emailNotifications', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Notificações por SMS</Label>
                <p className="text-sm text-gray-500">Receber alertas por SMS</p>
              </div>
              <Switch
                checked={settings.smsNotifications}
                onCheckedChange={(checked) => handleSettingChange('smsNotifications', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Notificações Push</Label>
                <p className="text-sm text-gray-500">Receber notificações no navegador</p>
              </div>
              <Switch
                checked={settings.pushNotifications}
                onCheckedChange={(checked) => handleSettingChange('pushNotifications', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Configurações de Atendimento */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Atendimento</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Atribuição Automática</Label>
                <p className="text-sm text-gray-500">Distribuir conversas automaticamente</p>
              </div>
              <Switch
                checked={settings.autoAssignment}
                onCheckedChange={(checked) => handleSettingChange('autoAssignment', checked)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="maxConversations">Máximo de Conversas por Atendente</Label>
              <Input
                id="maxConversations"
                type="number"
                value={settings.maxConversationsPerAgent}
                onChange={(e) => handleSettingChange('maxConversationsPerAgent', parseInt(e.target.value))}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="responseTime">Limite de Tempo de Resposta (minutos)</Label>
              <Input
                id="responseTime"
                type="number"
                value={settings.responseTimeLimit}
                onChange={(e) => handleSettingChange('responseTimeLimit', parseInt(e.target.value))}
              />
            </div>
          </CardContent>
        </Card>

        {/* Configurações de Integração */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="h-5 w-5" />
              <span>Integrações</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="whatsappToken">Token do WhatsApp Business</Label>
              <div className="relative">
                <Input
                  id="whatsappToken"
                  type={showPassword ? "text" : "password"}
                  value={settings.whatsappToken}
                  onChange={(e) => handleSettingChange('whatsappToken', e.target.value)}
                  placeholder="Insira o token do WhatsApp"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="messengerToken">Token do Facebook Messenger</Label>
              <Input
                id="messengerToken"
                type="password"
                value={settings.messengerToken}
                onChange={(e) => handleSettingChange('messengerToken', e.target.value)}
                placeholder="Insira o token do Messenger"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="emailProvider">Provedor de E-mail</Label>
              <Select
                value={settings.emailProvider}
                onValueChange={(value) => handleSettingChange('emailProvider', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gmail">Gmail</SelectItem>
                  <SelectItem value="outlook">Outlook</SelectItem>
                  <SelectItem value="yahoo">Yahoo</SelectItem>
                  <SelectItem value="custom">Personalizado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Mensagens Automáticas */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="h-5 w-5" />
              <span>Mensagens Automáticas</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="welcomeMessage">Mensagem de Boas-vindas</Label>
              <Textarea
                id="welcomeMessage"
                value={settings.welcomeMessage}
                onChange={(e) => handleSettingChange('welcomeMessage', e.target.value)}
                rows={3}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="awayMessage">Mensagem de Ausência</Label>
              <Textarea
                id="awayMessage"
                value={settings.awayMessage}
                onChange={(e) => handleSettingChange('awayMessage', e.target.value)}
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Configurações de Segurança */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5" />
              <span>Segurança</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sessionTimeout">Timeout da Sessão (minutos)</Label>
                <Input
                  id="sessionTimeout"
                  type="number"
                  value={settings.sessionTimeout}
                  onChange={(e) => handleSettingChange('sessionTimeout', parseInt(e.target.value))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="passwordPolicy">Política de Senha</Label>
                <Select
                  value={settings.passwordPolicy}
                  onValueChange={(value) => handleSettingChange('passwordPolicy', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Baixa</SelectItem>
                    <SelectItem value="medium">Média</SelectItem>
                    <SelectItem value="high">Alta</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center justify-between pt-6">
                <div className="space-y-0.5">
                  <Label>Autenticação de Dois Fatores</Label>
                  <p className="text-sm text-gray-500">Requer 2FA para login</p>
                </div>
                <Switch
                  checked={settings.requireTwoFactor}
                  onCheckedChange={(checked) => handleSettingChange('requireTwoFactor', checked)}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Settings

