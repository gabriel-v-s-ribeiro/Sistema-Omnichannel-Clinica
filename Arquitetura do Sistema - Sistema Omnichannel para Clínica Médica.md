# Arquitetura do Sistema - Sistema Omnichannel para Clínica Médica

## 1. Arquitetura Geral

A arquitetura do sistema será baseada em microserviços, o que proporcionará flexibilidade, escalabilidade e manutenibilidade. A comunicação entre os serviços será feita através de APIs RESTful, garantindo um baixo acoplamento e facilitando a integração de novos canais e funcionalidades no futuro. A arquitetura será dividida em três camadas principais: a camada de apresentação (frontend), a camada de serviços (backend) e a camada de dados.

### 1.1. Camada de Apresentação (Frontend)

O frontend será desenvolvido como uma Single Page Application (SPA) utilizando o framework React. Isso proporcionará uma experiência de usuário rica e responsiva. A interface será dividida em três painéis principais, cada um atendendo a um perfil de usuário específico:

*   **Painel do Paciente:** Uma interface web simples e intuitiva onde os pacientes poderão interagir com a clínica, visualizar seu histórico de conversas e receber notificações.
*   **Painel do Atendente:** Uma interface mais robusta com a caixa de entrada unificada, ferramentas de produtividade e integração com a agenda médica.
*   **Painel do Gerente:** Um dashboard completo com métricas de desempenho, ferramentas de supervisão e gestão de filas.

### 1.2. Camada de Serviços (Backend)

O backend será composto por um conjunto de microserviços, cada um responsável por uma funcionalidade específica do sistema. Os principais microserviços serão:

*   **Serviço de Mensageria:** Responsável por receber, processar e enviar mensagens de todos os canais integrados (WhatsApp, Messenger, etc.).
*   **Serviço de Atendimento:** Gerenciará a lógica de negócio dos atendimentos, incluindo a distribuição de conversas, o roteamento para atendentes e a gestão das filas.
*   **Serviço de Usuários:** Responsável pela autenticação e autorização dos usuários (atendentes e gerentes).
*   **Serviço de Notificações:** Gerenciará o envio de notificações automáticas para os pacientes (lembretes de consulta, confirmações, etc.).
*   **Serviço de Relatórios:** Coletará e processará os dados para gerar os relatórios de desempenho e as métricas para o painel do gerente.

### 1.3. Camada de Dados

A camada de dados será composta por um banco de dados relacional (PostgreSQL) para armazenar os dados estruturados do sistema, como informações de usuários, agendamentos e configurações. Para o armazenamento das conversas e mensagens, será utilizado um banco de dados NoSQL (MongoDB), que oferece maior flexibilidade e escalabilidade para lidar com grandes volumes de dados não estruturados.

## 2. Modelagem de Dados

A seguir, apresentamos um modelo de dados simplificado para as principais entidades do sistema:

### 2.1. Banco de Dados Relacional (PostgreSQL)

*   **Usuários (Users):**
    *   `id` (PK)
    *   `nome`
    *   `email`
    *   `senha`
    *   `perfil` (atendente, gerente)
    *   `created_at`
    *   `updated_at`

*   **Pacientes (Patients):**
    *   `id` (PK)
    *   `nome`
    *   `telefone`
    *   `email`
    *   `created_at`
    *   `updated_at`

*   **Agendamentos (Appointments):**
    *   `id` (PK)
    *   `paciente_id` (FK)
    *   `medico_id`
    *   `data_hora`
    *   `status` (agendado, confirmado, cancelado)
    *   `created_at`
    *   `updated_at`

### 2.2. Banco de Dados NoSQL (MongoDB)

*   **Conversas (Conversations):**
    *   `_id` (PK)
    *   `paciente_id`
    *   `atendente_id`
    *   `canal` (WhatsApp, Messenger, etc.)
    *   `status` (aberta, em andamento, fechada)
    *   `created_at`
    *   `updated_at`
    *   `mensagens` (array de objetos `Message`)

*   **Mensagens (Messages):**
    *   `_id` (PK)
    *   `remetente` (paciente, atendente)
    *   `texto`
    *   `timestamp`

## 3. APIs e Integrações

As APIs serão projetadas seguindo o padrão RESTful, utilizando JSON como formato de dados. As principais APIs serão:

*   **API de Mensageria:**
    *   `POST /messages`: Envia uma nova mensagem.
    *   `GET /messages/{conversation_id}`: Obtém as mensagens de uma conversa.

*   **API de Atendimento:**
    *   `GET /tickets`: Lista os atendimentos em aberto.
    *   `POST /tickets/{ticket_id}/assign`: Atribui um atendimento a um atendente.

*   **API de Usuários:**
    *   `POST /login`: Autentica um usuário.
    *   `GET /users/{user_id}`: Obtém os dados de um usuário.

As integrações com serviços externos, como a API do WhatsApp Business e o sistema de prontuário eletrônico, serão feitas através de conectores específicos, que serão desenvolvidos como parte do backend.

