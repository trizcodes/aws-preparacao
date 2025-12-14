const allQuizData = [
            // TESTE 1
            {
                category: "TESTE 1: O QUE É COMPUTAÇÃO EM NUVEM",
                question: "Você deseja gerenciar APENAS aplicativos e dados. Que tipo de modelo de Cloud Computing você deve usar?",
                options: [
                    "No local",
                    "Infraestrutura como serviço (IaaS)",
                    "Software como serviço (SaaS)",
                    "Plataforma como serviço (PaaS)"
                ],
                correctAnswer: "d",
                explanation: "No modelo plataforma como serviço, você gerencia apenas os dados e os aplicativos."
            },
            {
                category: "TESTE 1: O QUE É COMPUTAÇÃO EM NUVEM",
                question: "Qual é o modelo de precificação da computação em nuvem?",
                options: [
                    "Desconto ao longo do tempo",
                    "Pay-as-you-go",
                    "Pague uma vez ao ano",
                    "Preços fixos"
                ],
                correctAnswer: "b",
                explanation: "Na computação em nuvem você é cobrado apenas pelo que usa."
            },
            {
                category: "TESTE 1: O QUE É COMPUTAÇÃO EM NUVEM",
                question: "Qual das opções a seguir NÃO é uma das Cinco Características da Computação em Nuvem?",
                options: [
                    "Elasticidade e escalabilidade rápidas",
                    "Multilocação e pool de recursos",
                    "Agente de suporte dedicado para ajudá-lo a implantar aplicativos",
                    "Autoatendimento sob demanda"
                ],
                correctAnswer: "c",
                explanation: "Esta não é uma das Cinco Características da Computação em Nuvem. Na nuvem, tudo é self-service."
            },
            {
                category: "TESTE 1: O QUE É COMPUTAÇÃO EM NUVEM",
                question: "Quais são os 3 fundamentos de precificação da Nuvem AWS?",
                options: [
                    "Computação, armazenamento e transferência de dados na Nuvem AWS",
                    "Computação, rede e transferência de dados para fora da Nuvem AWS",
                    "Computação, armazenamento e transferência de dados para fora da Nuvem AWS",
                    "Armazenamento, funções e transferência de dados na Nuvem AWS"
                ],
                correctAnswer: "c",
                explanation: "Computação, armazenamento e transferência de dados para fora da Nuvem AWS são os 3 fundamentos de definição de preço da Nuvem AWS."
            },
            {
                category: "TESTE 1: O QUE É COMPUTAÇÃO EM NUVEM",
                question: "Qual das opções a seguir NÃO é um ponto de consideração ao escolher uma região da AWS?",
                options: [
                    "Conformidade com a governança de dados",
                    "Latência",
                    "Disponibilidade de capacidade",
                    "Precificação"
                ],
                correctAnswer: "c",
                explanation: "A capacidade é ilimitada na nuvem, você não precisa se preocupar com isso. Os 4 pontos a serem considerados ao escolher uma região da AWS são: conformidade com a governança de dados e os requisitos legais, proximidade com os clientes, serviços e recursos disponíveis em uma região e preços."
            },
            {
                category: "TESTE 1: O QUE É COMPUTAÇÃO EM NUVEM",
                question: "Qual das opções a seguir NÃO é uma vantagem da computação em nuvem?",
                options: [
                    "Despesas de capital comercial (CAPEX) para despesas operacionais (OPEX)",
                    "Treine menos seus funcionários",
                    "Torne-se global em minutos",
                    "Pare de gastar dinheiro operando e mantendo data centers"
                ],
                correctAnswer: "b",
                explanation: "Você deve treinar mais seus funcionários para que eles possam usar a nuvem de forma eficaz."
            },
            {
                category: "TESTE 1: O QUE É COMPUTAÇÃO EM NUVEM",
                question: "As regiões da AWS são compostas por?",
                options: [
                    "Dois ou mais pontos de presença",
                    "Um ou mais data centers discretos",
                    "Três ou mais zonas de disponibilidade"
                ],
                correctAnswer: "c",
                explanation: "As regiões da AWS consistem em várias zonas de disponibilidade isoladas e fisicamente separadas dentro de uma área geográfica."
            },
            {
                category: "TESTE 1: O QUE É COMPUTAÇÃO EM NUVEM",
                question: "Qual dos seguintes serviços tem um escopo global?",
                options: [
                    "EC2",
                    "IAM",
                    "Lambda",
                    "Rekognition"
                ],
                correctAnswer: "b",
                explanation: "O IAM é um serviço global que abrange todas as regiões."
            },
            {
                category: "TESTE 1: O QUE É COMPUTAÇÃO EM NUVEM",
                question: "Qual das alternativas a seguir é a definição de computação em nuvem?",
                options: [
                    "Desenvolva, teste e inicie rapidamente aplicativos de software",
                    "Capacidade automática e rápida de adquirir recursos conforme necessário e liberar recursos quando não precisar mais deles",
                    "Disponibilidade sob demanda de recursos do sistema computacional, especialmente armazenamento de dados (armazenamento em nuvem) e poder computacional, sem gerenciamento ativo direto pelo usuário",
                    "Alterar tipos de recursos quando necessário"
                ],
                correctAnswer: "c",
                explanation: "Esta é a definição padrão de computação em nuvem."
            },
            {
                category: "TESTE 1: O QUE É COMPUTAÇÃO EM NUVEM",
                question: "O que define a distribuição de responsabilidades pela segurança na Nuvem AWS?",
                options: [
                    "Fundamentos de definição de preço da AWS",
                    "O Modelo de Responsabilidade Compartilhada",
                    "Política de uso aceitável da AWS",
                    "O Console de Gerenciamento da AWS"
                ],
                correctAnswer: "b",
                explanation: "O modelo de responsabilidade compartilhada define quem é responsável pelo quê na Nuvem AWS."
            },
            {
                category: "TESTE 1: O QUE É COMPUTAÇÃO EM NUVEM",
                question: "Uma empresa gostaria de se beneficiar das vantagens da nuvem pública, mas gostaria de manter ativos confidenciais em sua própria infraestrutura. Qual modelo de implantação a empresa deve usar?",
                options: [
                    "Nuvem privada",
                    "Nuvem pública",
                    "Nuvem híbrida"
                ],
                correctAnswer: "c",
                explanation: "O uso de um modelo de implantação de nuvem híbrida permite que você se beneficie da flexibilidade, escalabilidade e acesso ao armazenamento sob demanda, mantendo a segurança e o desempenho de sua própria infraestrutura."
            },
            {
                category: "TESTE 1: O QUE É COMPUTAÇÃO EM NUVEM",
                question: "O que NÃO está autorizado a fazer na AWS de acordo com a Política de uso aceitável da AWS?",
                options: [
                    "Criar um aplicativo de jogos",
                    "Implantar um site",
                    "Executar análises em conteúdo roubado",
                    "Faça backup de seus dados"
                ],
                correctAnswer: "c",
                explanation: "Você pode executar análises na AWS, mas não pode executar análises em conteúdo fraudulento."
            },

            // TESTE 2
            {
                category: "TESTE 2: GERENCIAMENTO DE IDENTIDADE E ACESSO (IAM)",
                question: "Qual é uma definição adequada de funções do IAM?",
                options: [
                    "Uma entidade do IAM que define um conjunto de permissões para fazer solicitações de serviço da AWS, que serão usadas pelos serviços da AWS",
                    "Usuários do IAM em vários grupos",
                    "Uma política de senha",
                    "Permissões atribuídas aos usuários para executar ações"
                ],
                correctAnswer: "a",
                explanation: "Alguns serviços da AWS precisarão executar ações em seu nome. Para fazer isso, você atribui permissões aos serviços da AWS com funções do IAM."
            },
            {
                category: "TESTE 2: GERENCIAMENTO DE IDENTIDADE E ACESSO (IAM)",
                question: "Qual das opções a seguir é uma ferramenta de segurança do IAM?",
                options: [
                    "Relatório de credenciais do IAM",
                    "Gerente de contas raiz do IAM",
                    "Relatório de Serviços de IAM",
                    "Consultor de Segurança do IAM"
                ],
                correctAnswer: "a",
                explanation: "O relatório de credenciais do IAM lista todos os usuários da sua conta e o status de suas várias credenciais. A outra ferramenta de segurança do IAM é o IAM Access Advisor."
            },
            {
                category: "TESTE 2: GERENCIAMENTO DE IDENTIDADE E ACESSO (IAM)",
                question: "Qual resposta está INCORRETA em relação aos usuários do IAM?",
                options: [
                    "Os usuários do IAM podem pertencer a vários grupos",
                    "Os usuários do IAM não precisam pertencer a um grupo",
                    "Os usuários do IAM podem ter políticas atribuídas a eles",
                    "Os usuários do IAM acessam a AWS com as credenciais da conta raiz"
                ],
                correctAnswer: "d",
                explanation: "Os usuários do IAM acessam a AWS usando um nome de usuário e uma senha."
            },
            {
                category: "TESTE 2: GERENCIAMENTO DE IDENTIDADE E ACESSO (IAM)",
                question: "Qual das alternativas a seguir é uma prática recomendada do IAM?",
                options: [
                    "Não use a conta de usuário raiz",
                    "Criar vários usuários para uma pessoa física",
                    "Compartilhe credenciais para que um colega possa executar uma tarefa para você",
                    "Não habilite a MFA para facilitar o acesso"
                ],
                correctAnswer: "a",
                explanation: "Você só deseja usar a conta raiz para criar seu primeiro usuário do IAM e para algumas tarefas de gerenciamento de contas e serviços."
            },
            {
                category: "TESTE 2: GERENCIAMENTO DE IDENTIDADE E ACESSO (IAM)",
                question: "O que são políticas do IAM?",
                options: [
                    "Ações executáveis de serviços da AWS",
                    "Documentos JSON para definir permissões de usuários, grupos ou funções",
                    "Regras para configurar uma senha para usuários do IAM"
                ],
                correctAnswer: "b",
                explanation: "Uma política do IAM é uma entidade que, quando anexada a uma identidade ou recurso, define suas permissões."
            },
            {
                category: "TESTE 2: GERENCIAMENTO DE IDENTIDADE E ACESSO (IAM)",
                question: "No modelo de responsabilidade compartilhada, pelo que o cliente é responsável no IAM?",
                options: [
                    "Segurança da infraestrutura",
                    "Validação de conformidade",
                    "Análise de configuração e vulnerabilidade",
                    "Atribuir aos usuários políticas adequadas do IAM"
                ],
                correctAnswer: "d",
                explanation: "Os clientes são responsáveis por definir e usar políticas do IAM."
            },
            {
                category: "TESTE 2: GERENCIAMENTO DE IDENTIDADE E ACESSO (IAM)",
                question: "Qual das seguintes afirmações é VERDADEIRA?",
                options: [
                    "A AWS CLI pode interagir com a AWS usando comandos em seu shell de linha de comando, enquanto o AWS SDK pode interagir com a AWS programaticamente.",
                    "O AWS SDK pode interagir com a AWS usando comandos em seu shell de linha de comando, enquanto a AWS CLI pode interagir com a AWS programaticamente."
                ],
                correctAnswer: "a",
                explanation: "Esta afirmação é verdadeira."
            },
            {
                category: "TESTE 2: GERENCIAMENTO DE IDENTIDADE E ACESSO (IAM)",
                question: "Qual princípio você deve aplicar em relação às permissões do IAM?",
                options: [
                    "Conceder mais privilégios",
                    "Conceder privilégios mínimos",
                    "Conceda permissões se o funcionário solicitar",
                    "Restringir permissões de conta raiz"
                ],
                correctAnswer: "b",
                explanation: "Está correto! Não dê mais permissões do que o usuário precisa."
            },
            {
                category: "TESTE 2: GERENCIAMENTO DE IDENTIDADE E ACESSO (IAM)",
                question: "O que você deve fazer para aumentar a segurança da sua conta root?",
                options: [
                    "Habilitar autenticação multifator (MFA)",
                    "Remover permissões da conta root",
                    "Use a AWS somente por meio da Interface de Linha de Comando (CLI)"
                ],
                correctAnswer: "a",
                explanation: "Você deseja habilitar a MFA para adicionar uma camada de segurança."
            },

            // TESTE 3
            {
                category: "TESTE 3: ELASTIC COMPUTE CLOUD (EC2)",
                question: "Qual opção de compra do EC2 pode oferecer o maior desconto, mas não é adequada para trabalhos ou bancos de dados críticos?",
                options: [
                    "Instâncias reservadas",
                    "Instâncias conversíveis",
                    "Hosts dedicados",
                    "Instâncias spot"
                ],
                correctAnswer: "d",
                explanation: "As instâncias spot são boas para cargas de trabalho curtas, mas são menos confiáveis."
            },
            {
                category: "TESTE 3: ELASTIC COMPUTE CLOUD (EC2)",
                question: "Qual ferramenta de segurança de rede você pode usar para controlar o tráfego de entrada e saída de instâncias do EC2?",
                options: [
                    "Lista de controle de acesso à rede (NACL)",
                    "Acesso de identidade e gerenciamento (IAM)",
                    "GuardDuty",
                    "Grupos de segurança"
                ],
                correctAnswer: "d",
                explanation: "Os grupos de segurança operam noível da instância e podem controlar o tráfego."
            },
            {
                category: "TESTE 3: ELASTIC COMPUTE CLOUD (EC2)",
                question: "De acordo com o modelo de responsabilidade compartilhada, quem é responsável pelos patches e atualizações do sistema operacional nas instâncias do EC2?",
                options: [
                    "O cliente",
                    "AWS",
                    "Tanto a AWS quanto o cliente"
                ],
                correctAnswer: "a",
                explanation: "O cliente é responsável pelos patches e atualizações do sistema operacional nas instâncias do EC2."
            },
            {
                category: "TESTE 3: ELASTIC COMPUTE CLOUD (EC2)",
                question: "Por quanto tempo você pode reservar uma instância reservada do EC2?",
                options: [
                    "1 ou 3 anos",
                    "2 ou 4 anos",
                    "6 meses ou 1 ano",
                    "A qualquer momento entre 1 e 3 anos."
                ],
                correctAnswer: "a",
                explanation: "Os prazos de 1 ou 3 anos estão disponíveis para instâncias reservadas do EC2."
            },
            {
                category: "TESTE 3: ELASTIC COMPUTE CLOUD (EC2)",
                question: "Uma empresa gostaria de implantar um aplicativo de computação de alta performance (HPC) no EC2. Qual tipo de instância do EC2 deve ser escolhido?",
                options: [
                    "Otimizado para computação",
                    "Armazenamento otimizado",
                    "Otimizado para memória",
                    "Uso geral"
                ],
                correctAnswer: "a",
                explanation: "As instâncias do EC2 otimizadas para computação são ótimas para cargas de trabalho com uso intensivo de computação."
            },
            {
                category: "TESTE 3: ELASTIC COMPUTE CLOUD (EC2)",
                question: "Qual das opções a seguir NÃO é uma opção de compra de instância do EC2?",
                options: [
                    "Instâncias spot",
                    "Instâncias reservadas",
                    "Instâncias sob demanda",
                    "Conectar instâncias"
                ],
                correctAnswer: "d",
                explanation: "Essa opção de compra de instância do EC2 não existe."
            },
            {
                category: "TESTE 3: ELASTIC COMPUTE CLOUD (EC2)",
                question: "Qual opção de compra do EC2 você deve usar para um aplicativo que planeja executar em um servidor continuamente por 1 ano?",
                options: [
                    "Instâncias reservadas",
                    "Instâncias spot",
                    "Instâncias sob demanda",
                    "Instâncias conversíveis"
                ],
                correctAnswer: "a",
                explanation: "As instâncias reservadas são boas para cargas de trabalho longas. Você pode reservar instâncias por 1 ou 3 anos."
            },

            // TESTE 4
            {
                category: "TESTE 4: QUESTIONÁRIO SOBRE ARMAZENAMENTO DE INSTÂNCIAS DO EC2",
                question: "Qual armazenamento do EC2 você usaria para criar um sistema de arquivos de rede compartilhado para suas instâncias do EC2?",
                options: [
                    "EBS Volume",
                    "Armazenamento de instâncias do EC2",
                    "EBS Snapshots",
                    "EFS"
                ],
                correctAnswer: "d",
                explanation: "O Amazon EFS é um serviço totalmente gerenciado que facilita a configuração, a escalabilidade e a otimização de custos do armazenamento de arquivos na Amazon Cloud."
            },
            {
                category: "TESTE 4: QUESTIONÁRIO SOBRE ARMAZENAMENTO DE INSTÂNCIAS DO EC2",
                question: "Qual serviço pode ser usado para automatizar os processos de gerenciamento de imagens?",
                options: [
                    "AMI",
                    "Construtor de imagens do EC2",
                    "EBS Snapshots",
                    "IAM"
                ],
                correctAnswer: "b",
                explanation: "O EC2 Image Builder é um pipeline automatizado para a criação, manutenção, validação, compartilhamento e implantação de imagens do Linux ou Windows."
            },
            {
                category: "TESTE 4: QUESTIONÁRIO SOBRE ARMAZENAMENTO DE INSTÂNCIAS DO EC2",
                question: "Qual das opções a seguir é um sistema de arquivos nativo do Microsoft Windows totalmente gerenciado?",
                options: [
                    "EFS",
                    "FSx",
                    "EBS"
                ],
                correctAnswer: "b",
                explanation: "O Amazon FSx torna fácil e econômico iniciar e executar sistemas de arquivos populares totalmente gerenciados pela AWS (FSx for Windows File Server e FSx for Lustre)."
            },
            {
                category: "TESTE 4: QUESTIONÁRIO SOBRE ARMAZENAMENTO DE INSTÂNCIAS DO EC2",
                question: "Para que as AMIs NÃO são usadas?",
                options: [
                    "Adicione sua própria licença de software",
                    "Adicione sua própria configuração",
                    "Adicione seu próprio sistema operacional",
                    "Adicione seus próprios endereços IP"
                ],
                correctAnswer: "d",
                explanation: "Você não pode usar AMIs para adicionar seus endereços IP. Os endereços IP são adicionados a uma instância à medida que você a cria."
            },
            {
                category: "TESTE 4: QUESTIONÁRIO SOBRE ARMAZENAMENTO DE INSTÂNCIAS DO EC2",
                question: "Os volumes do EBS NÃO PODEM ser anexados a várias instâncias do EC2 ao mesmo tempo.",
                options: [
                    "Verdadeiro",
                    "Falso"
                ],
                correctAnswer: "a",
                explanation: "Os volumes do EBS podem ser anexados a apenas uma instância do EC2 por vez, mas as instâncias do EC2 podem ter vários volumes do EBS anexados a elas."
            },
            {
                category: "TESTE 4: QUESTIONÁRIO SOBRE ARMAZENAMENTO DE INSTÂNCIAS DO EC2",
                question: "Um volume do EBS é uma unidade de rede que você pode anexar às suas instâncias enquanto elas são executadas, para que os dados das instâncias persistam mesmo após o encerramento.",
                options: [
                    "Verdadeiro",
                    "Falso"
                ],
                correctAnswer: "a",
                explanation: "O EBS Volumes permite que os dados das instâncias persistam mesmo após o encerramento."
            },
            {
                category: "TESTE 4: QUESTIONÁRIO SOBRE ARMAZENAMENTO DE INSTÂNCIAS DO EC2",
                question: "Qual afirmação está CORRETA em relação ao armazenamento de instâncias do EC2?",
                options: [
                    "Não é bom usar como disco para armazenar conteúdo em cache",
                    "Ele tem um melhor desempenho de E/S, mas os dados serão perdidos se a instância do EC2 for encerrada",
                    "Seus dados estão sempre seguros com o armazenamento de instâncias do EC2"
                ],
                correctAnswer: "b",
                explanation: "O armazenamento de instâncias do EC2 tem um melhor desempenho de E/S, mas os dados são perdidos se a instância for interrompida ou encerrada."
            },
            {
                category: "TESTE 4: QUESTIONÁRIO SOBRE ARMAZENAMENTO DE INSTÂNCIAS DO EC2",
                question: "O que é um snapshot do EBS?",
                options: [
                    "O sistema operacional em uma instância do EC2",
                    "Um backup do seu volume do EBS em um determinado momento",
                    "A quantidade de CPU e RAM de uma instância do EC2"
                ],
                correctAnswer: "b",
                explanation: "Os snapshots do EBS são usados para fazer backup de dados em seus volumes do EBS em um determinado momento."
            },
            {
                category: "TESTE 4: QUESTIONÁRIO SOBRE ARMAZENAMENTO DE INSTÂNCIAS DO EC2",
                question: "Onde você pode encontrar a AMI de terceiros para usá-la para executar sua instância do EC2?",
                options: [
                    "AMI públicos",
                    "Minhas próprias AMIs",
                    "AWS Marketplace AMIs"
                ],
                correctAnswer: "c",
                explanation: "Você pode usar as AMIs do AWS Marketplace para usar a AMI de outra pessoa."
            },
            {
                category: "TESTE 4: QUESTIONÁRIO SOBRE ARMAZENAMENTO DE INSTÂNCIAS DO EC2",
                question: "A que está vinculado um volume do EBS?",
                options: [
                    "Uma região",
                    "A data center",
                    "Um ponto de presença",
                    "Uma zona de disponibilidade"
                ],
                correctAnswer: "d",
                explanation: "Os volumes do EBS estão vinculados a apenas uma zona de disponibilidade."
            },

            // TESTE 5
            {
                category: "TESTE 5: ELB E ASG",
                question: "Qual é o principal objetivo da Alta Disponibilidade na Nuvem?",
                options: [
                    "Aumente a escalabilidade",
                    "Aplicação próspera mesmo em caso de desastre",
                    "Acesso em computadores e smartphones",
                    "Lide com cargas maiores executando instâncias do EC2 com base na demanda"
                ],
                correctAnswer: "b",
                explanation: "Alta disponibilidade significa aplicativos executados em pelo menos duas AZs para sobreviver a uma perda de data center."
            },
            {
                category: "TESTE 5: ELB E ASG",
                question: "Qual balanceador de carga oferecido pela AWS você deve usar para lidar com centenas de milhares de conexões com baixa latência?",
                options: [
                    "Balanceador de Carga de Aplicativos",
                    "Balanceador de carga de rede",
                    "Elastic Load Balancer"
                ],
                correctAnswer: "b",
                explanation: "Um Network Load Balancer pode lidar com milhões de solicitações por segundo com baixa latência. Ele opera na camada 4."
            },
            {
                category: "TESTE 5: ELB E ASG",
                question: "Alterar um tipo de instância do EC2 de t3a.medium para t3a.2xlarge é um exemplo de?",
                options: [
                    "Escala horizontal",
                    "Alta disponibilidade",
                    "Agilidade",
                    "Escala vertical"
                ],
                correctAnswer: "d",
                explanation: "Dimensionamento vertical significa aumentar o tamanho da instância. Mudar de um t3a.medium para um t3a.2xlarge é um exemplo de aumento de tamanho."
            },
            {
                category: "TESTE 5: ELB E ASG",
                question: "O que você pode usar para lidar de forma rápida e automática com a carga variável em seus sites e aplicativos adicionando recursos de computação?",
                options: [
                    "Um Elastic Load Balancer",
                    "Um tipo de instância maior",
                    "Um grupo do Auto Scaling",
                    "Verificações de integridade em suas instâncias do EC2"
                ],
                correctAnswer: "c",
                explanation: "Um grupo do Auto Scaling (ASG) pode aumentar e diminuir a escala de forma automática e rápida para corresponder à carga variável."
            },
            {
                category: "TESTE 5: ELB E ASG",
                question: "Qual das seguintes afirmações está INCORRETA em relação aos grupos do Auto Scaling?",
                options: [
                    "Substituir instâncias não íntegras",
                    "São econômicos ao operar na capacidade ideal",
                    "Registrar automaticamente novas instâncias em um balanceador de carga",
                    "Alterar automaticamente os tipos de instâncias do EC2"
                ],
                correctAnswer: "d",
                explanation: "Os grupos do Auto Scaling podem adicionar ou remover instâncias, mas do mesmo tipo. Eles não podem alterar os tipos de instâncias do EC2 em tempo real."
            },
            {
                category: "TESTE 5: ELB E ASG",
                question: "Qual balanceador de carga é mais adequado para tráfego de balanceamento de carga HTTP/HTTPS?",
                options: [
                    "Balanceador de carga de rede",
                    "Balanceador de carga clássico",
                    "Elastic Load Balancer",
                    "Balanceador de Carga de Aplicativos"
                ],
                correctAnswer: "d",
                explanation: "Os Application Load Balancers são usados para balanceamento de carga HTTP e HTTPS. Eles são os mais adequados para esse tipo de tráfego."
            },
            {
                category: "TESTE 5: ELB E ASG",
                question: "Qual das opções a seguir NÃO é uma estratégia de Auto Scaling?",
                options: [
                    "Dimensionamento manual",
                    "Dimensionamento dinâmico",
                    "Escalonamento ativo",
                    "Escalonamento preditivo"
                ],
                correctAnswer: "c",
                explanation: "Esta não é uma estratégia de dimensionamento. As estratégias de Auto Scaling incluem: manual, dinâmica (simples/em etapas, rastreamento de destino, programada) e preditiva."
            },
            {
                category: "TESTE 5: ELB E ASG",
                question: "Qual serviço da AWS oferece escalabilidade horizontal fácil da capacidade computacional?",
                options: [
                    "EBS",
                    "AMI",
                    "IAM",
                    "ASG"
                ],
                correctAnswer: "d",
                explanation: "O ASG (Auto Scaling Groups) oferece a capacidade de aumentar e aumentar a escala adicionando ou removendo instâncias com base na demanda."
            },
            {
                category: "TESTE 5: ELB E ASG",
                question: "Qual das seguintes instruções NÃO é um recurso dos Load Balancers?",
                options: [
                    "Faça verificações regulares de integridade em suas instâncias",
                    "Distribuir a carga em várias instâncias downstream",
                    "Lidar com falhas de instâncias downstream",
                    "Dimensionamento automático de back-end"
                ],
                correctAnswer: "d",
                explanation: "Os Load Balancers não podem ajudar no dimensionamento automático de back-end. Você deve usar grupos do Auto Scaling."
            },

            // TESTE 6
            {
                category: "TESTE 6: SIMPLE STORAGE SERVICE (S3)",
                question: "Qual classe de armazenamento do S3 é a mais econômica para arquivar dados sem necessidade de tempo de recuperação?",
                options: [
                    "Amazon Glacier",
                    "Amazon Glacier Deep Archive",
                    "Amazon S3 Standard - Acesso pouco frequente",
                    "Armazenamento inteligente em camadas do Amazon S3"
                ],
                correctAnswer: "b",
                explanation: "O Amazon Glacier Deep Archive é a opção mais econômica se você deseja arquivar dados e não tem um requisito de tempo de recuperação."
            },
            {
                category: "TESTE 6: SIMPLE STORAGE SERVICE (S3)",
                question: "Qual serviço híbrido da AWS é usado para permitir que os servidores locais usem perfeitamente a Nuvem AWS na camada de armazenamento?",
                options: [
                    "Armazenamento de blocos elásticos",
                    "Snowball",
                    "S3",
                    "Gateway de armazenamento"
                ],
                correctAnswer: "d",
                explanation: "O AWS Storage Gateway é um serviço de armazenamento em nuvem híbrida que oferece acesso local a armazenamento em nuvem praticamente ilimitado."
            },
            {
                category: "TESTE 6: SIMPLE STORAGE SERVICE (S3)",
                question: "Do que os objetos NÃO são compostos?",
                options: [
                    "Chave",
                    "Valor",
                    "Chaves de acesso",
                    "Metadados"
                ],
                correctAnswer: "c",
                explanation: "As chaves de acesso são usadas para assinar solicitações programáticas para a AWS CLI ou a API da AWS."
            },
            {
                category: "TESTE 6: SIMPLE STORAGE SERVICE (S3)",
                question: "Onde os objetos são armazenados no Amazon S3?",
                options: [
                    "Pastas",
                    "Buckets",
                    "Files",
                    "Bin"
                ],
                correctAnswer: "b",
                explanation: "Os buckets armazenam objetos no Amazon S3."
            },
            {
                category: "TESTE 6: SIMPLE STORAGE SERVICE (S3)",
                question: "O que você pode usar para definir ações para mover objetos do S3 entre diferentes classes de armazenamento?",
                options: [
                    "Política de escalabilidade",
                    "Políticas de bucket",
                    "Regras de ciclo de vida",
                    "Replicação"
                ],
                correctAnswer: "c",
                explanation: "As regras de ciclo de vida podem ser usadas para definir quando os objetos do S3 devem ser transferidos para outra classe de armazenamento."
            },
            {
                category: "TESTE 6: SIMPLE STORAGE SERVICE (S3)",
                question: "Uma organização sem fins lucrativos precisa transferir regularmente petabytes de dados para a nuvem e ter acesso à capacidade de computação local. Qual serviço pode ajudar nessa tarefa?",
                options: [
                    "Snowball Edge - Armazenamento otimizado",
                    "Snowball Edge - Otimizado para computação",
                    "Snowcone",
                    "Snowmobile"
                ],
                correctAnswer: "a",
                explanation: "Os dispositivos otimizados para armazenamento do Snowball Edge são adequados para migrações de dados em grande escala e fluxos de trabalho de transferência recorrentes."
            },
            {
                category: "TESTE 6: SIMPLE STORAGE SERVICE (S3)",
                question: "Qual classe de armazenamento do S3 é adequada para dados acessados com menos frequência, mas com acesso rápido quando necessário, mantendo uma alta durabilidade e permitindo uma falha na zona de disponibilidade?",
                options: [
                    "Amazon S3 Standard – Uso geral",
                    "Amazon Glacier",
                    "Acesso infrequente ao Amazon S3 One Zone",
                    "Amazon S3 Standard - Acesso pouco frequente"
                ],
                correctAnswer: "d",
                explanation: "O Amazon S3 Standard-Infrequent Access permite armazenar dados acessados com pouca frequência, com acesso rápido quando necessário."
            },

            // TESTE 7
            {
                category: "TESTE 7: DATABASES E ANALYTICS",
                question: "Você deseja criar uma blockchain descentralizada na AWS. Qual serviço da AWS você usaria?",
                options: [
                    "DocumentDB",
                    "QLDB",
                    "Blockchain gerenciado",
                    "QuickSight"
                ],
                correctAnswer: "c",
                explanation: "O Amazon Managed Blockchain é um serviço totalmente gerenciado que facilita a criação e o gerenciamento de redes blockchain escaláveis."
            },
            {
                category: "TESTE 7: DATABASES E ANALYTICS",
                question: "Qual banco de dados da AWS é um data warehouse?",
                options: [
                    "DynamoDB",
                    "ElastiCache",
                    "RedShift",
                    "RDS"
                ],
                correctAnswer: "c",
                explanation: "O Amazon Redshift é um serviço de data warehouse totalmente gerenciado em escala de petabytes."
            },
            {
                category: "TESTE 7: DATABASES E ANALYTICS",
                question: "Qual serviço da AWS é sempre sem servidor e tem recursos de SQL?",
                options: [
                    "RDS",
                    "Aurora",
                    "DynamoDB",
                    "Athena"
                ],
                correctAnswer: "d",
                explanation: "O Amazon Athena é um serviço de consulta interativo que facilita a análise de dados no Amazon S3 usando SQL padrão. O Athena não tem servidor."
            },
            {
                category: "TESTE 7: DATABASES E ANALYTICS",
                question: "Você gostaria de usar um serviço sem servidor para preparar dados para que possam ser carregados para análise. Qual serviço você usaria?",
                options: [
                    "Athena",
                    "RDS",
                    "Glue",
                    "ElastiCache"
                ],
                correctAnswer: "c",
                explanation: "O AWS Glue é um serviço de extração, transformação e carregamento (ETL) totalmente gerenciado."
            },
            {
                category: "TESTE 7: DATABASES E ANALYTICS",
                question: "Qual banco de dados relacional é uma tecnologia proprietária da AWS e é otimizado para a nuvem?",
                options: [
                    "DynamoDB",
                    "Oracle",
                    "Athena",
                    "Aurora"
                ],
                correctAnswer: "d",
                explanation: "O Amazon Aurora é um banco de dados relacional compatível com MySQL e PostgreSQL criado para a nuvem. É uma tecnologia proprietária da AWS."
            },
            {
                category: "TESTE 7: DATABASES E ANALYTICS",
                question: "Você gostaria de migrar bancos de dados para a AWS enquanto ainda pode usar o banco de dados durante a migração. Qual serviço permite que você faça isso?",
                options: [
                    "Elastic MapReduce (EMR)",
                    "Serviço de Migração de Banco de Dados (DMS)",
                    "Gateway de armazenamento da AWS",
                    "Snowball"
                ],
                correctAnswer: "b",
                explanation: "O AWS Database Migration Service ajuda você a migrar bancos de dados para a AWS com rapidez e segurança. O banco de dados de origem permanece totalmente operacional."
            },
            {
                category: "TESTE 7: DATABASES E ANALYTICS",
                question: "Como você pode criar clusters do Hadoop para analisar e processar uma grande quantidade de dados?",
                options: [
                    "EMR",
                    "Athena",
                    "Instâncias do EC2",
                    "Redshift"
                ],
                correctAnswer: "a",
                explanation: "O Amazon EMR ajuda a criar clusters Hadoop (Big Data) para analisar e processar uma grande quantidade de dados."
            },
            {
                category: "TESTE 7: DATABASES E ANALYTICS",
                question: "Qual banco de dados in-memory da AWS você pode usar para reduzir a carga dos bancos de dados e tem alta performance e baixa latência?",
                options: [
                    "Redshift",
                    "ElastiCache",
                    "RDS",
                    "DynamoDB"
                ],
                correctAnswer: "b",
                explanation: "Os caches do ElastiCache são bancos de dados na memória com alta performance e baixa latência. Eles ajudam a reduzir a carga dos bancos de dados."
            },
            {
                category: "TESTE 7: DATABASES E ANALYTICS",
                question: "Qual é o nome de um repositório central para armazenar metadados estruturais e operacionais para ativos de dados no AWS Glue?",
                options: [
                    "Tabela de dados do Glue",
                    "Dicionário de dados do Glue",
                    "Catálogo de dados do Glue"
                ],
                correctAnswer: "c",
                explanation: "O catálogo de dados do AWS Glue é um repositório central para armazenar metadados estruturais e operacionais para todos os seus ativos de dados."
            },
            {
                category: "TESTE 7: DATABASES E ANALYTICS",
                question: "Qual dos seguintes bancos de dados é um serviço gerenciado com recurso SQL adequado para OLTP (Processamento de Transações Online)?",
                options: [
                    "DynamoDB",
                    "Redshift",
                    "RDS",
                    "MySQL no EC2"
                ],
                correctAnswer: "c",
                explanation: "O Amazon Relational Database Service (Amazon RDS) é um serviço gerenciado de SQL... Ele é adequado para cargas de trabalho OLTP."
            },
            {
                category: "TESTE 7: DATABASES E ANALYTICS",
                question: "Você gostaria de configurar um banco de dados NoSQL que possa ser dimensionado sem tempo de inatividade e possa lidar com milhões de solicitações por segundo. Qual banco de dados da AWS é mais adequado para este trabalho?",
                options: [
                    "DynamoDB",
                    "RDS",
                    "Redshift",
                    "Athena"
                ],
                correctAnswer: "a",
                explanation: "O DynamoDB é um serviço de banco de dados não relacional rápido e flexível para qualquer escala. Ele pode ser dimensionado sem tempo de inatividade."
            },
            {
                category: "TESTE 7: DATABASES E ANALYTICS",
                question: "Qual serviço da AWS pode criar gráficos complexos para detecção de fraudes?",
                options: [
                    "Redshift",
                    "Netuno",
                    "QLDB",
                    "Glue"
                ],
                correctAnswer: "b",
                explanation: "O Amazon Neptune é um serviço de banco de dados gráfico... Ele pode ser usado para gráficos de conhecimento, detecção de fraudes, etc."
            },
            {
                category: "TESTE 7: DATABASES E ANALYTICS",
                question: "Qual serviço sem servidor da AWS pode usar inteligência de negócios baseada em machine learning para criar painéis interativos, como análises de negócios?",
                options: [
                    "Amazon QuickSight",
                    "Aurora",
                    "Athena",
                    "Blockchain gerenciado"
                ],
                correctAnswer: "a",
                explanation: "O Amazon QuickSight é um serviço de business intelligence (BI) rápido e baseado na nuvem que facilita o fornecimento de insights."
            },
            {
                category: "TESTE 7: DATABASES E ANALYTICS",
                question: "Uma empresa gostaria de configurar um banco de dados MongoDB totalmente gerenciado. Qual banco de dados da AWS é mais adequado para essa tarefa?",
                options: [
                    "Amazon DocumentDB",
                    "ElastiCache",
                    "RDS",
                    "Netuno"
                ],
                correctAnswer: "a",
                explanation: "O Amazon DocumentDB (compatível com o MongoDB) é um serviço de banco de dados de documentos... que oferece suporte a cargas de trabalho do MongoDB."
            },
            {
                category: "TESTE 7: DATABASES E ANALYTICS",
                question: "Qual recurso exclusivo do DynamoDB é um cache na memória que pode melhorar seu desempenho em até 10 vezes?",
                options: [
                    "ElastiCache",
                    "Pontos de presença",
                    "O Amazon DynamoDB Accelerator (DAX)",
                    "Snowball Edge"
                ],
                correctAnswer: "c",
                explanation: "O Amazon DynamoDB Accelerator (DAX) é um cache na memória totalmente gerenciado... para o Amazon DynamoDB que oferece uma melhoria de desempenho de até 10 vezes."
            },
            {
                category: "TESTE 7: DATABASES E ANALYTICS",
                question: "O principal objetivo das implantações do RDS Multi-AZ é a alta disponibilidade, enquanto o principal objetivo das réplicas de leitura do RDS é a escalabilidade.",
                options: [
                    "Verdadeiro",
                    "Falso"
                ],
                correctAnswer: "a",
                explanation: "O principal objetivo das implantações do RDS Multi-AZ é a alta disponibilidade, e o principal objetivo das réplicas de leitura do RDS é a escalabilidade."
            },

            // TESTE 8
            {
                category: "TESTE 8: QUESTIONÁRIO DE OUTROS SERVIÇOS DE COMPUTAÇÃO",
                question: "Como você é cobrado no AWS Lambda?",
                options: [
                    "Por linguagem de programação",
                    "Por número de funções",
                    "Por chamada e por duração",
                    "Por tempo inativo"
                ],
                correctAnswer: "c",
                explanation: "No AWS Lambda, você é cobrado por solicitação e tempo de computação, é isso."
            },
            {
                category: "TESTE 8: QUESTIONÁRIO DE OUTROS SERVIÇOS DE COMPUTAÇÃO",
                question: "Você gostaria de executar contêineres do Docker na AWS sem se preocupar com o provisionamento ou gerenciamento de qualquer infraestrutura. [...] Qual serviço da AWS você deve usar?",
                options: [
                    "ECS",
                    "Fargate",
                    "ECR",
                    "Lambda"
                ],
                correctAnswer: "b",
                explanation: "O Fargate permite que você execute contêineres do Docker na AWS e você não precisa provisionar e manter a infraestrutura (=sem instâncias do EC2 para gerenciar). É Serverless."
            },
            {
                category: "TESTE 8: QUESTIONÁRIO DE OUTROS SERVIÇOS DE COMPUTAÇÃO",
                question: "Um iniciante completo na nuvem gostaria de criar um aplicativo simples com preços previsíveis. Que serviço essa pessoa deve usar?",
                options: [
                    "EC2",
                    "Lambda",
                    "Amazon Lightsail",
                    "Inicio Fácil"
                ],
                correctAnswer: "c",
                explanation: "O Amazon Lightsail foi projetado para ser a maneira mais fácil de iniciar e gerenciar um servidor virtual privado com a AWS... por um preço baixo e previsível."
            },
            {
                category: "TESTE 8: QUESTIONÁRIO DE OUTROS SERVIÇOS DE COMPUTAÇÃO",
                question: "Qual é o nome da plataforma de desenvolvimento de software que permite executar aplicativos da mesma maneira, independentemente de onde eles são executados?",
                options: [
                    "Dolphin",
                    "Shark",
                    "Docker",
                    "ECS"
                ],
                correctAnswer: "c",
                explanation: "O Docker é uma plataforma de desenvolvimento de software que permite executar aplicativos da mesma maneira, independentemente de onde eles são executados."
            },
            {
                category: "TESTE 8: QUESTIONÁRIO DE OUTROS SERVIÇOS DE COMPUTAÇÃO",
                question: "Como você descreveria melhor o \"orientado a eventos\" no AWS Lambda?",
                options: [
                    "Acontece em um determinado dia",
                    "Acontece em um determinado momento",
                    "Acontece regularmente",
                    "Acontece quando necessário"
                ],
                correctAnswer: "d",
                explanation: "\"Orientado a eventos\" no Lambda significa que as funções são invocadas quando necessário. Eles são acionados."
            },
            {
                category: "TESTE 8: QUESTIONÁRIO DE OUTROS SERVIÇOS DE COMPUTAÇÃO",
                question: "Qual serviço da AWS permite que você execute contêineres do Docker na AWS, mas exige que você provisione e mantenha a infraestrutura?",
                options: [
                    "ECR",
                    "EC2",
                    "ECS",
                    "Fargate"
                ],
                correctAnswer: "c",
                explanation: "O ECS permite que você execute contêineres do Docker na AWS, mas você deve provisionar e manter a infraestrutura (ou seja, instâncias do EC2)."
            },
            {
                category: "TESTE 8: QUESTIONÁRIO DE OUTROS SERVIÇOS DE COMPUTAÇÃO",
                question: "Qual das seguintes afirmações está INCORRETA em relação à definição do termo \"sem servidor\"?",
                options: [
                    "Serverless permite que você implante funções como um serviço",
                    "Não há servidores",
                    "Você não precisa gerenciar servidores",
                    "Lambda é o pioneiro sem servidor"
                ],
                correctAnswer: "b",
                explanation: "Serverless não significa que não há servidores, você simplesmente não os gerencia, provisiona e vê, mas eles existem."
            },
            {
                category: "TESTE 8: QUESTIONÁRIO DE OUTROS SERVIÇOS DE COMPUTAÇÃO",
                question: "Qual das seguintes instruções NÃO é um recurso do AWS Lambda?",
                options: [
                    "Integração com todo o conjunto de serviços da AWS",
                    "Funções virtuais",
                    "Dimensionamento automatizado e contínuo",
                    "Definição de um mínimo e um máximo de instâncias do EC2 em execução"
                ],
                correctAnswer: "d",
                explanation: "Esse é um recurso do Auto Scaling Groups, não do AWS Lambda."
            },
            {
                category: "TESTE 8: QUESTIONÁRIO DE OUTROS SERVIÇOS DE COMPUTAÇÃO",
                question: "Uma empresa precisa executar milhares de trabalhos, mas gostaria de NÃO gerenciar os recursos de computação. Que serviço ele pode usar?",
                options: [
                    "ECS",
                    "Instâncias spot do EC2",
                    "Instâncias do EC2",
                    "AWS Batch"
                ],
                correctAnswer: "d",
                explanation: "O AWS Batch permite que desenvolvedores... executem com facilidade e eficiência centenas de milhares de trabalhos de computação em lote na AWS."
            },
            {
                category: "TESTE 8: QUESTIONÁRIO DE OUTROS SERVIÇOS DE COMPUTAÇÃO",
                question: "Onde você deve armazenar suas imagens privadas do Docker para que possam ser executadas pelo ECS ou pelo Fargate?",
                options: [
                    "Registro do Elastic Docker",
                    "Registro de arquivos do Elastic Docker",
                    "Registro de contêiner elástico",
                    "Registro de contêiner privado elástico"
                ],
                correctAnswer: "c",
                explanation: "O Elastic Container Registry (ECR) é um serviço em que você armazena sua imagem do Docker para que ela possa ser executada pelo ECS ou pelo Fargate."
            },
            {
                category: "TESTE 8: QUESTIONÁRIO DE OUTROS SERVIÇOS DE COMPUTAÇÃO",
                question: "Qual serviço sem servidor da AWS pode ser usado por desenvolvedores para criar APIs?",
                options: [
                    "ECR",
                    "Lambda",
                    "API Gateway"
                ],
                correctAnswer: "c",
                explanation: "O Amazon API Gateway é um serviço sem servidor totalmente gerenciado que facilita a criação, publicação, manutenção, monitoramento e proteção de APIs."
            },

            // TESTE 9
            {
                category: "TESTE 9: IMPLANTAÇÕES E GERENCIAMENTO DE INFRAESTRUTURA EM ESCALA",
                question: "Qual serviço gerenciado da AWS permite automatizar implantações de software em uma combinação híbrida de instâncias do EC2 e servidores locais?",
                options: [
                    "CodeDeploy",
                    "CloudFormation",
                    "Elastic Beanstalk",
                    "CodePipeline"
                ],
                correctAnswer: "a",
                explanation: "O AWS CodeDeploy é um serviço que automatiza implantações de código em qualquer instância, incluindo instâncias do Amazon EC2 e instâncias executadas on-premises."
            },
            {
                category: "TESTE 9: IMPLANTAÇÕES E GERENCIAMENTO DE INFRAESTRUTURA EM ESCALA",
                question: "Você é um desenvolvedor de software... Você precisa de um sistema de controle de versão seguro... Qual serviço da AWS pode ajudar?",
                options: [
                    "CodeDeploy",
                    "CodeCommit",
                    "CodePipeline",
                    "Elastic Beanstalk"
                ],
                correctAnswer: "b",
                explanation: "O AWS CodeCommit é um serviço de controle de origem gerenciado, seguro e altamente escalável que facilita a colaboração das equipes no código."
            },
            {
                category: "TESTE 9: IMPLANTAÇÕES E GERENCIAMENTO DE INFRAESTRUTURA EM ESCALA",
                question: "Você precisa de uma interface de usuário unificada que ofereça visibilidade, controle e recursos de aplicação de patches... Qual serviço você deve usar?",
                options: [
                    "Gateway de armazenamento",
                    "Elastic Beanstalk",
                    "Serviço de contêiner elástico",
                    "AWS Systems Manager"
                ],
                correctAnswer: "d",
                explanation: "O AWS Systems Manager oferece visibilidade e controle de sua infraestrutura na AWS. Ele é usado para corrigir sistemas em escala."
            },
            {
                category: "TESTE 9: IMPLANTAÇÕES E GERENCIAMENTO DE INFRAESTRUTURA EM ESCALA",
                question: "Um desenvolvedor gostaria de implantar infraestrutura na AWS, mas só conhece Python. Qual serviço da AWS pode ajudá-lo?",
                options: [
                    "Kit de desenvolvimento de software (SDK)",
                    "Kit de Desenvolvimento em Nuvem (CDK)",
                    "CloudFormation",
                    "CodeBuild"
                ],
                correctAnswer: "b",
                explanation: "O AWS Cloud Development Kit (AWS CDK) é uma estrutura de desenvolvimento de software de código aberto para definir seus recursos de aplicativos em nuvem usando linguagens de programação conhecidas."
            },
            {
                category: "TESTE 9: IMPLANTAÇÕES E GERENCIAMENTO DE INFRAESTRUTURA EM ESCALA",
                question: "Qual das opções a seguir permite implantar qualquer infraestrutura da AWS como um código?",
                options: [
                    "Elastic Beanstalk",
                    "CodeDeploy",
                    "CloudFormation",
                    "AWS Systems Manager"
                ],
                correctAnswer: "c",
                explanation: "O AWS CloudFormation fornece uma linguagem comum para você modelar e provisionar recursos de aplicativos da AWS... Ele permite que você implante a infraestrutura como um código."
            },
            {
                category: "TESTE 9: IMPLANTAÇÕES E GERENCIAMENTO DE INFRAESTRUTURA EM ESCALA",
                question: "Qual serviço é chamado de PaaS (Plataforma como Serviço)?",
                options: [
                    "Elastic Beanstalk",
                    "CodeDeploy",
                    "CloudFormation",
                    "EC2"
                ],
                correctAnswer: "a",
                explanation: "O Elastic Beanstalk é uma plataforma como serviço (PaaS). Você gerencia apenas dados e aplicativos."
            },
            {
                category: "TESTE 9: IMPLANTAÇÕES E GERENCIAMENTO DE INFRAESTRUTURA EM ESCALA",
                question: "O que é chamado de declaração dos recursos da AWS que compõem uma pilha?",
                options: [
                    "CloudFormation Schemas",
                    "CloudFormation Diagrams",
                    "CloudFormation Templates",
                    "CloudFormation Models"
                ],
                correctAnswer: "c",
                explanation: "Os modelos do AWS CloudFormation são arquivos de texto formatados em JSON ou YAML. Eles são declarações dos recursos da AWS que compõem uma pilha."
            },
            {
                category: "TESTE 9: IMPLANTAÇÕES E GERENCIAMENTO DE INFRAESTRUTURA EM ESCALA",
                question: "Qual dos seguintes serviços um desenvolvedor pode usar para armazenar dependências de código?",
                options: [
                    "CodeBuild",
                    "CodeCommit",
                    "CodeDeploy",
                    "CodeArtifact"
                ],
                correctAnswer: "d",
                explanation: "O AWS CodeArtifact é um serviço de repositório de artefatos totalmente gerenciado (também chamado de dependências de código)."
            },
            {
                category: "TESTE 9: IMPLANTAÇÕES E GERENCIAMENTO DE INFRAESTRUTURA EM ESCALA",
                question: "Qual serviço sem servidor pode ser usado para criar código e executar testes?",
                options: [
                    "CodeDeploy",
                    "Kit de Desenvolvimento em Nuvem (CDK)",
                    "CodePipeline",
                    "AWS CodeBuild"
                ],
                correctAnswer: "d",
                explanation: "O AWS CodeBuild é um serviço de integração contínua totalmente gerenciado que compila código-fonte, executa testes... ele é sem servidor."
            },
            {
                category: "TESTE 9: IMPLANTAÇÕES E GERENCIAMENTO DE INFRAESTRUTURA EM ESCALA",
                question: "O CloudFormation e o Elastic Beanstalk são gratuitos.",
                options: [
                    "Verdadeiro",
                    "Falso"
                ],
                correctAnswer: "a",
                explanation: "São gratuitos, mas voce paga pelos recursos criados."
            },

            // TESTE 10
            {
                category: "TESTE 10: QUESTIONÁRIO DE INFRAESTRUTURA GLOBAL DA AWS",
                question: "Quais políticas de roteamento do Route 53 você usaria para rotear o tráfego para vários recursos nas proporções especificadas?",
                options: [
                    "Política de roteamento simples (Simple Routing Policy)",
                    "Política de roteamento ponderado (Weighted Routing Policy)",
                    "Política de roteamento de latência (Latency Routing Policy)",
                    "Política de roteamento de failover (Failover Routing Policy)"
                ],
                correctAnswer: "b",
                explanation: "A política de roteamento ponderada é usada para rotear o tráfego para vários recursos nas proporções especificadas."
            },
            {
                category: "TESTE 10: QUESTIONÁRIO DE INFRAESTRUTURA GLOBAL DA AWS",
                question: "Qual serviço é otimizado para implantar aplicativos de latência ultrabaixa em dispositivos 5G?",
                options: [
                    "AWS Wavelength",
                    "Rota 53",
                    "CloudFront"
                ],
                correctAnswer: "a",
                explanation: "O AWS Wavelength é uma oferta de infraestrutura da AWS otimizada para aplicativos de computação de borda móvel."
            },
            {
                category: "TESTE 10: QUESTIONÁRIO DE INFRAESTRUTURA GLOBAL DA AWS",
                question: "Você precisa permitir transferências rápidas, fáceis e seguras de arquivos por longas distâncias no S3. Qual serviço você usaria?",
                options: [
                    "Acelerador global da AWS",
                    "Aceleração de transferência do S3",
                    "Replicação entre regiões do S3"
                ],
                correctAnswer: "b",
                explanation: "O Amazon S3 Transfer Acceleration permite transferências rápidas, fáceis e seguras de arquivos em longas distâncias... O Transfer Acceleration aproveita os pontos de presença... do Amazon CloudFront."
            },
            {
                category: "TESTE 10: QUESTIONÁRIO DE INFRAESTRUTURA GLOBAL DA AWS",
                question: "O que o AWS CloudFront usa para melhorar o desempenho de leitura?",
                options: [
                    "Proteção DDoS",
                    "Buckets do S3 de leitura rápida",
                    "Armazenamento em cache de conteúdo em pontos de presença",
                    "Armazenamento em cache de conteúdo em regiões de borda"
                ],
                correctAnswer: "c",
                explanation: "O CloudFront usa o ponto de presença para armazenar conteúdo em cache e, portanto, aproximar mais do seu conteúdo dos visualizadores."
            },
            {
                category: "TESTE 10: QUESTIONÁRIO DE INFRAESTRUTURA GLOBAL DA AWS",
                question: "Qual serviço pode ser usado para executar a infraestrutura e os serviços da AWS on-premises para uma arquitetura de nuvem híbrida?",
                options: [
                    "CloudFront",
                    "AWS Outposts",
                    "DMS",
                    "Gateway de armazenamento"
                ],
                correctAnswer: "b",
                explanation: "O AWS Outposts traz serviços, infraestrutura e modelos operacionais nativos da AWS para praticamente qualquer datacenter... ou instalação on-premises."
            },
            {
                category: "TESTE 10: QUESTIONÁRIO DE INFRAESTRUTURA GLOBAL DA AWS",
                question: "Qual das seguintes afirmações NÃO é motivo para uma aplicação global?",
                options: [
                    "Latência reduzida",
                    "Recuperação de desastres",
                    "Dimensione elasticamente sob demanda",
                    "Proteção contra ataques"
                ],
                correctAnswer: "c",
                explanation: "Um aplicativo global não é usado especificamente para escalar elasticamente sob demanda. Você pode usar grupos do Auto Scaling para isso."
            },
            {
                category: "TESTE 10: QUESTIONÁRIO DE INFRAESTRUTURA GLOBAL DA AWS",
                question: "Quais recursos estão disponíveis com o Route 53?",
                options: [
                    "Verificações de integridade, escalonamento automático, política de roteamento, DNS",
                    "Balanceamento de carga, DNS, registro de domínio, monitoramento",
                    "Registro de domínio, DNS, verificações de integridade, proteção contra DDoS",
                    "Registro de domínio, DNS, verificações de integridade, política de roteamento"
                ],
                correctAnswer: "d",
                explanation: "Os recursos do Route 53 são (lista não exaustiva): Registro de domínio, DNS, Verificações de integridade, Política de roteamento."
            },
            {
                category: "TESTE 10: QUESTIONÁRIO DE INFRAESTRUTURA GLOBAL DA AWS",
                question: "Com quais serviços o CloudFront se integra para proteger contra ataques na web?",
                options: [
                    "WAF & Shield",
                    "WAF e IAM",
                    "IAM & Shield",
                    "Grupos de segurança e WAF"
                ],
                correctAnswer: "a",
                explanation: "Você pode usar listas de controle de acesso à web (ACLs da web) do AWS WAF... Para proteção adicional contra ataques DDoS, a AWS também fornece o AWS Shield Standard e o AWS Shield Advanced."
            },

            // TESTE 11
            {
                category: "TESTE 11: QUESTIONÁRIO DE INTEGRAÇÕES EM NUVEM",
                question: "Uma empresa que usa o Apache ActiveMQ está migrando para a nuvem. Qual serviço da AWS ele pode usar?",
                options: [
                    "Amazon SQS",
                    "Amazon SNS",
                    "Amazon MQ",
                    "Amazon Kinesis"
                ],
                correctAnswer: "c",
                explanation: "O Amazon MQ é um serviço gerenciado de agente de mensagens para Apache ActiveMQ e RabbitMQ."
            },
            {
                category: "TESTE 11: QUESTIONÁRIO DE INTEGRAÇÕES EM NUVEM",
                question: "Qual serviço é um serviço de mensagens pub/sub totalmente gerenciado... usando um sistema baseado em push?",
                options: [
                    "Serviço de Notificação Simples (SNS)",
                    "Serviço de fila simples (SQS)",
                    "Grupos de Auto Scaling (ASG)"
                ],
                correctAnswer: "a",
                explanation: "O Amazon Simple Notification Service (SNS) é um serviço de mensagens pub/sub... Ele usa um sistema baseado em push."
            },
            {
                category: "TESTE 11: QUESTIONÁRIO DE INTEGRAÇÕES EM NUVEM",
                question: "Você pode usar o Kinesis para realizar análises em tempo real de streams de vídeo.",
                options: [
                    "Verdadeiro",
                    "Falso"
                ],
                correctAnswer: "a",
                explanation: "O Amazon Kinesis facilita a coleta, o processamento e a análise de dados de streaming em tempo real... O Kinesis oferece quatro serviços: Data Firehose, Data Analytics, Data Streams, Video Streams."
            },
            {
                category: "TESTE 11: QUESTIONÁRIO DE INTEGRAÇÕES EM NUVEM",
                question: "Qual princípio é aplicado principalmente ao usar o Amazon SQS ou o Amazon SNS?",
                options: [
                    "Escalabilidade",
                    "Automação",
                    "Desacoplar seus aplicativos"
                ],
                correctAnswer: "c",
                explanation: "Ao usar o SQS ou o SNS, você aplica o princípio de \"desacoplar seus aplicativos\"."
            },
            {
                category: "TESTE 11: QUESTIONÁRIO DE INTEGRAÇÕES EM NUVEM",
                question: "Qual serviço permite enviar, armazenar e receber mensagens... usando um sistema baseado em pull?",
                options: [
                    "Serviço de Notificação Simples (SNS)",
                    "Serviço de fila simples (SQS)",
                    "Grupos de Auto Scaling (ASG)"
                ],
                correctAnswer: "b",
                explanation: "O Amazon Simple Queue Service (SQS) é um serviço de enfileiramento de mensagens totalmente gerenciado... Ele usa um sistema baseado em pull."
            },

            // TESTE 12
            {
                category: "TESTE 12: QUESTIONÁRIO DE MONITORAMENTO DE NUVEM",
                question: "Qual recurso do CloudWatch você usaria para acionar notificações quando uma métrica atingisse um limite especificado?",
                options: [
                    "Eventos do CloudWatch",
                    "CloudWatch Logs",
                    "Alarmes do CloudWatch",
                    "Gatilhos do CloudWatch"
                ],
                correctAnswer: "c",
                explanation: "O recurso CloudWatch Alarms permite que você assista às métricas do CloudWatch e receba notificações quando as métricas estiverem fora dos níveis."
            },
            {
                category: "TESTE 12: QUESTIONÁRIO DE MONITORAMENTO DE NUVEM",
                question: "Qual serviço da AWS ajuda os desenvolvedores a analisar e depurar aplicativos de produção e distribuídos?",
                options: [
                    "Observação da nuvem",
                    "AWS X-Ray",
                    "Painel de Integridade do Serviço (Service Health Dashboard)",
                    "CloudTrail"
                ],
                correctAnswer: "b",
                explanation: "O AWS X-Ray ajuda os desenvolvedores a analisar e depurar aplicativos distribuídos de produção."
            },
            {
                category: "TESTE 12: QUESTIONÁRIO DE MONITORAMENTO DE NUVEM",
                question: "Qual serviço da AWS fornece alertas e orientações de correção quando a AWS está enfrentando eventos que podem afetar você?",
                options: [
                    "Painel de integridade do serviço da AWS (AWS Service Health Dashboard)",
                    "Amazon CloudWatch",
                    "Painel de integridade da conta da AWS (AWS Account Health Dashboard)",
                    "AWS CloudTrail"
                ],
                correctAnswer: "c",
                explanation: "O AWS Health Dashboard fornece alertas e orientações de correção quando a AWS está enfrentando eventos que podem afetar você."
            },
            {
                category: "TESTE 12: QUESTIONÁRIO DE MONITORAMENTO DE NUVEM",
                question: "Você precisa configurar o monitoramento de métricas para cada serviço na AWS. Qual serviço você usaria?",
                options: [
                    "CloudTrail",
                    "X-Ray",
                    "Amazon CloudWatch",
                    "Personal Health Dashboard"
                ],
                correctAnswer: "c",
                explanation: "O Amazon CloudWatch é um serviço de monitoramento para recursos de nuvem da AWS... Você pode usar o Amazon CloudWatch para coletar e rastrear métricas."
            },
            {
                category: "TESTE 12: QUESTIONÁRIO DE MONITORAMENTO DE NUVEM",
                question: "Qual serviço permite inspecionar, auditar e registrar eventos e chamadas de API feitas em sua conta da AWS?",
                options: [
                    "X-Ray",
                    "CloudWatch",
                    "CloudTrail"
                ],
                correctAnswer: "c",
                explanation: "O AWS CloudTrail é um serviço da web que registra atividades feitas em sua conta... permite governança, conformidade, auditoria operacional e auditoria de risco."
            },
            {
                category: "TESTE 12: QUESTIONÁRIO DE MONITORAMENTO DE NUVEM",
                question: "Qual serviço da AWS analisa automaticamente o código e fornece recomendações de desempenho?",
                options: [
                    "X-ray",
                    "CodePipeline",
                    "CodeGuru"
                ],
                correctAnswer: "c",
                explanation: "O Amazon CodeGuru é uma ferramenta de desenvolvedor que fornece recomendações inteligentes para melhorar a qualidade do código."
            },
            {
                category: "TESTE 12: QUESTIONÁRIO DE MONITORAMENTO DE NUVEM",
                question: "Como você descreveria o Amazon CloudWatch Logs?",
                options: [
                    "Um serviço único e altamente escalável que centraliza os logs de todos os seus sistemas, aplicativos e serviços da AWS",
                    "Um serviço que fornece um fluxo em tempo real de eventos do sistema",
                    "Um serviço que permite governança, conformidade, auditoria operacional e auditoria de risco",
                    "Um serviço que permite executar códigos sem provisionar ou gerenciar servidores"
                ],
                correctAnswer: "a",
                explanation: "Você pode usar o Amazon CloudWatch Logs para monitorar, armazenar e acessar seus arquivos de log de instâncias do... EC2, AWS CloudTrail, Route 53 e outras fontes."
            },
            {
                category: "TESTE 12: QUESTIONÁRIO DE MONITORAMENTO DE NUVEM",
                question: "Se um recurso for excluído na AWS, qual serviço você deve usar para investigar primeiro?",
                options: [
                    "CloudTrail",
                    "CloudWatch Logs",
                    "Personal Health DashBoard"
                ],
                correctAnswer: "a",
                explanation: "O CloudTrail pode registrar o histórico de eventos/chamadas de API feitas em sua conta da AWS, o que ajudará a determinar quem ou o que excluiu o recurso."
            },

            // TESTE 13
            {
                category: "TESTE 13: VPC E NETWORKING",
                question: "Suas sub-redes privadas precisam se conectar à Internet enquanto permanecem privadas. Qual componente da VPC gerenciada pela AWS permite que você faça isso?",
                options: [
                    "Instâncias NAT",
                    "Internet Gateway",
                    "Grupos de segurança",
                    "NAT Gateways"
                ],
                correctAnswer: "d",
                explanation: "Os gateways NAT permitem que suas instâncias em suas sub-redes privadas acessem a Internet enquanto permanecem privadas e são gerenciados pela AWS."
            },
            {
                category: "TESTE 13: VPC E NETWORKING",
                question: "Uma sub-rede pública pode ser acessada pela Internet, enquanto uma sub-rede privada não pode ser acessada pela Internet.",
                options: [
                    "Sim",
                    "Não, todas as sub-redes podem ser acessadas pela Internet",
                    "Não, nem todas as sub-redes podem ser acessadas pela Internet"
                ],
                correctAnswer: "a",
                explanation: "Uma sub-rede pública pode ser acessada pela Internet, enquanto uma sub-rede privada não pode ser acessada pela Internet."
            },
            {
                category: "TESTE 13: VPC E NETWORKING",
                question: "Que tipo de firewall tem regras ALLOW e DENY e opera no nível da sub-rede?",
                options: [
                    "Lista de controle de acesso à rede (NACL)",
                    "Firewall de aplicativo Web (WAF)",
                    "Grupos de segurança",
                    "CloudDuty"
                ],
                correctAnswer: "a",
                explanation: "Uma lista de controle de acesso à rede (NACL) é uma camada opcional de segurança... atua como um firewall para controlar o tráfego... de uma ou mais sub-redes. Eles têm regras ALLOW e DENY."
            },
            {
                category: "TESTE 13: VPC E NETWORKING",
                question: "Você gostaria de conectar centenas de VPCs e seus datacenters locais. Qual serviço da AWS permite que você vincule tudo isso de forma eficiente?",
                options: [
                    "VPN site a site",
                    "Gateway de trânsito (Transit Gateway)",
                    "Internet Gateway",
                    "Conexão direta"
                ],
                correctAnswer: "b",
                explanation: "O Transit Gateway conecta milhares de redes VPC e locais em um único gateway."
            },
            {
                category: "TESTE 13: VPC E NETWORKING",
                question: "Uma empresa precisa de duas VPCs para se comunicarem entre si. O que eles podem usar?",
                options: [
                    "VPC Endpoints",
                    "Conexão direta da AWS",
                    "Internet Gateway",
                    "VPC Peering"
                ],
                correctAnswer: "d",
                explanation: "A conexão de emparelhamento de VPC é uma conexão de rede entre duas VPCs usando a rede da AWS."
            },
            {
                category: "TESTE 13: VPC E NETWORKING",
                question: "Você precisa de uma seção logicamente isolada da AWS, onde você pode executar recursos da AWS em uma rede privada definida por você. O que você deve usar?",
                options: [
                    "Sub-redes",
                    "Zonas de disponibilidade",
                    "Uma VPC",
                    "Instâncias NAT"
                ],
                correctAnswer: "c",
                explanation: "Uma nuvem privada virtual (VPC) é uma rede virtual dedicada à sua conta da AWS. Ele é logicamente isolado de outras redes virtuais."
            },
            {
                category: "TESTE 13: VPC E NETWORKING",
                question: "Uma empresa precisa ter uma conexão privada, segura e rápida entre seus datacenters on-premises e a Nuvem AWS. Qual conexão eles devem usar?",
                options: [
                    "Conexão AWS",
                    "VPN site a site",
                    "VPC Peering",
                    "AWS Direct Connect"
                ],
                correctAnswer: "d",
                explanation: "O AWS Direct Connect é uma solução de serviço de nuvem que facilita o estabelecimento de uma conexão de rede privada dedicada de suas instalações para a AWS."
            },
            {
                category: "TESTE 13: VPC E NETWORKING",
                question: "Sua VPC precisa se conectar à Internet. Qual componente da VPC pode ajudar?",
                options: [
                    "NAT Gateways",
                    "Instâncias NAT",
                    "ACL de rede",
                    "Internet Gateway"
                ],
                correctAnswer: "d",
                explanation: "Um gateway da Internet é um componente da VPC... que permite a comunicação entre sua VPC e a Internet."
            },

            // TESTE 14
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "Os dados armazenados em uma instância do RDS (Amazon Relational Database Service) seriam chamados de:",
                options: [
                    "Dados em trânsito",
                    "Dados em repouso",
                    "Dados criptografados"
                ],
                correctAnswer: "b",
                explanation: "Dados em repouso significam dados armazenados ou arquivados em um dispositivo."
            },
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "De acordo com o Modelo de Responsabilidade Compartilhada, quem é responsável pelo firewall e pela configuração de rede para instâncias do EC2?",
                options: [
                    "AWS",
                    "O cliente",
                    "A AWS e o cliente"
                ],
                correctAnswer: "b",
                explanation: "O cliente é responsável pela configuração do firewall e da rede. Os clientes são responsáveis pela \"Segurança na Nuvem\"."
            },
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "Qual dos seguintes serviços você pode usar para descobrir e proteger seus dados confidenciais na AWS?",
                options: [
                    "Macie",
                    "Shield",
                    "Artifact",
                    "X-Ray"
                ],
                correctAnswer: "a",
                explanation: "O Amazon Macie é um serviço de segurança que usa machine learning para descobrir, classificar e proteger automaticamente dados confidenciais."
            },
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "Qual serviço da AWS permite que você encontre rapidamente a raiz de possíveis problemas de segurança para tomar ações mais rápidas?",
                options: [
                    "Inspetor",
                    "Detetive",
                    "Observação da nuvem",
                    "WAF"
                ],
                correctAnswer: "b",
                explanation: "O Amazon Detective facilita a análise, a investigação e a identificação rápida da causa raiz de possíveis problemas de segurança."
            },
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "Uma empresa gostaria de proteger seus aplicativos da Web contra explorações comuns... Qual serviço da AWS eles devem usar?",
                options: [
                    "Grupos de Auto Scaling (ASG)",
                    "Shield",
                    "CloudHSM",
                    "Firewall de aplicativo Web (WAF)"
                ],
                correctAnswer: "d",
                explanation: "O AWS WAF é um firewall de aplicações web que ajuda a proteger suas aplicações web ou APIs contra explorações comuns da web."
            },
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "Onde você pode encontrar acesso sob demanda à documentação de conformidade da AWS e aos contratos da AWS?",
                options: [
                    "AWS Artifact",
                    "Painel de Saúde Pessoal (Personal Health Dashboard)",
                    "Gerenciador de segredos (Secrets Manager)",
                    "Modelo de Responsabilidade Compartilhada (Shared Responsibility Model)"
                ],
                correctAnswer: "a",
                explanation: "O AWS Artifact é o recurso central ideal para obter informações relacionadas à conformidade que são importantes para você."
            },
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "Você pode realizar qualquer tipo de teste de penetração em qualquer serviço da AWS sem aprovação prévia.",
                options: [
                    "Verdadeiro",
                    "Falso"
                ],
                correctAnswer: "b",
                explanation: "O teste de penetração é permitido sem aprovação prévia em 8 serviços. DDoS, inundação de portas e inundação de protocolo são exemplos de atividades proibidas."
            },
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "Você deseja registrar configurações e alterações ao longo do tempo. Qual serviço permite que você faça isso?",
                options: [
                    "AWS Config",
                    "Inspetor",
                    "GuardDuty",
                    "Secrets Manager"
                ],
                correctAnswer: "a",
                explanation: "O AWS Config é um serviço que permite avaliar, auditar e avaliar as configurações de seus recursos da AWS."
            },
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "Uma empresa gostaria de proteger as comunicações de rede usando certificados SSL e TLS. Qual serviço da AWS ele pode usar?",
                options: [
                    "Gerenciador de certificados (ACM)",
                    "Secrets Manager",
                    "Macie",
                    "WAF"
                ],
                correctAnswer: "a",
                explanation: "O AWS Certificate Manager é um serviço que permite provisionar, gerenciar e implantar facilmente certificados Secure Sockets Layer/Transport Layer Security (SSL/TLS)."
            },
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "De acordo com o Modelo de Responsabilidade Compartilhada, quem é responsável pelo Gerenciamento de Patches?",
                options: [
                    "AWS",
                    "O cliente",
                    "A AWS e o cliente"
                ],
                correctAnswer: "c",
                explanation: "A AWS é responsável por corrigir falhas na infraestrutura, mas os clientes são responsáveis por corrigir seus sistemas operacionais e aplicativos convidados."
            },
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "Você deseja automatizar centralmente as verificações de segurança em várias contas da AWS. Qual serviço da AWS você pode usar?",
                options: [
                    "Macie",
                    "Dectetive",
                    "CloudTrail",
                    "AWS Security Hub"
                ],
                correctAnswer: "d",
                explanation: "O AWS Security Hub fornece uma visão abrangente do estado de segurança na AWS e da conformidade com os padrões e práticas recomendadas de segurança."
            },
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "Qual dos seguintes serviços é gerenciado pela AWS e é usado para gerenciar chaves de criptografia?",
                options: [
                    "CloudHSM",
                    "KMS",
                    "AWS Secrets Manager",
                    "IAM"
                ],
                correctAnswer: "b",
                explanation: "O AWS KMS é um serviço gerenciado que permite criar e controlar facilmente as chaves usadas para operações criptográficas. É gerenciado pela AWS."
            },
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "Uma empresa gostaria de automatizar a segurança em instâncias do EC2 para avaliar a segurança e as vulnerabilidades... Qual serviço da AWS ele deve usar?",
                options: [
                    "AWS Config",
                    "Consultor de confiança (Trusted Advisor)",
                    "Inspector",
                    "Systems Manager"
                ],
                correctAnswer: "c",
                explanation: "O Amazon Inspector é um serviço automatizado de avaliação de segurança que ajuda a melhorar a segurança e a conformidade de aplicativos implantados na AWS."
            },
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "Qual das seguintes ações NÃO requer o usuário root?",
                options: [
                    "Feche sua conta da AWS",
                    "Alterar seu plano do AWS Support",
                    "Registrar-se como vendedor no Marketplace de instância reservada",
                    "Acesse o painel de faturamento"
                ],
                correctAnswer: "d",
                explanation: "Esta é uma ação que não requer o usuário root. Por padrão, somente o usuário raiz pode acessar o painel de faturamento, mas você pode anexar uma política a um usuário do IAM."
            },
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "De acordo com o Modelo de Responsabilidade Compartilhada, quem é responsável por proteger o hardware?",
                options: [
                    "AWS",
                    "O cliente",
                    "A AWS e o cliente"
                ],
                correctAnswer: "a",
                explanation: "A AWS é responsável por proteger o hardware. A AWS é responsável pela \"Segurança da Nuvem\"."
            },
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "Qual função ÚNICA do serviço da AWS é proteger os aplicativos em execução contra ataques DDoS?",
                options: [
                    "WAF",
                    "Shield",
                    "CloudFront",
                    "KMS"
                ],
                correctAnswer: "b",
                explanation: "O Shield é usado apenas para proteger aplicativos em execução contra ataques DDoS."
            },
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "Qual serviço é um serviço de detecção de ameaças que monitora continuamente atividades maliciosas e comportamentos não autorizados?",
                options: [
                    "KMS",
                    "WAF",
                    "Inspetor",
                    "Amazon GuardDuty"
                ],
                correctAnswer: "d",
                explanation: "O Amazon GuardDuty é um serviço de detecção de ameaças que monitora continuamente atividades maliciosas e comportamentos não autorizados."
            },
            {
                category: "TESTE 14: QUESTIONÁRIO DE SEGURANÇA E CONFORMIDADE",
                question: "Qual das opções a seguir NÃO é uma situação em que você deve entrar em contato com a equipe de abuso da AWS?",
                options: [
                    "Ataque DDoS de endereços IP de propriedade da AWS",
                    "Spam de endereços IP de propriedade da AWS ou recursos da AWS",
                    "Hospedagem de conteúdo censurável ou protegido por direitos autorais na AWS",
                    "Perder seu dispositivo MFA"
                ],
                correctAnswer: "d",
                explanation: "Esta não é uma situação em que você deve entrar em contato com a equipe de abuso da AWS."
            },

            // TESTE 15
            {
                category: "TESTE 15: Questionário de Contas, Faturamento e Suporte",
                question: "Qual das opções a seguir permite que você gerencie centralmente todas as permissões de usuários e funções em sua organização da AWS?",
                options: [
                    "Gerente Técnico de Contas (TAM)",
                    "Políticas de controle de serviço (SCPs)",
                    "AWS IAM",
                    "AWS Config"
                ],
                correctAnswer: "b",
                explanation: "As políticas de controle de serviço (SCPs) são um tipo de política da organização que você pode usar para gerenciar permissões em sua organização."
            },
            {
                category: "TESTE 15: Questionário de Contas, Faturamento e Suporte",
                question: "Você gostaria de configurar e controlar automaticamente um ambiente seguro da AWS com várias contas... Qual ferramenta da AWS você pode usar?",
                options: [
                    "AWS Control Tower",
                    "Organizations",
                    "Trusted Advisor",
                    "Security Hub"
                ],
                correctAnswer: "a",
                explanation: "O AWS Control Tower oferece a maneira mais fácil de configurar e controlar um ambiente novo, seguro e com várias contas da AWS."
            },
            {
                category: "TESTE 15: Questionário de Contas, Faturamento e Suporte",
                question: "Uma empresa gostaria de recomendações sobre seu desempenho, segurança e tolerância a falhas. O que ele pode usar?",
                options: [
                    "Inspector",
                    "Config",
                    "Consultor de confiança",
                    "Gerente Técnico de Contas (Technical Account Manager)"
                ],
                correctAnswer: "c",
                explanation: "O AWS Trusted Advisor é uma ferramenta online que fornece orientação em tempo real para ajudá-lo a provisionar seus recursos de acordo com as melhores práticas da AWS."
            },
            {
                category: "TESTE 15: Questionário de Contas, Faturamento e Suporte",
                question: "Qual das opções a seguir está INCORRETA em relação ao AWS Organizations?",
                options: [
                    "Gerenciar várias contas da AWS",
                    "Faturamento consolidado em todas as contas",
                    "Descontos por volume do uso agregado",
                    "Acesso mais rápido ao AWS Support"
                ],
                correctAnswer: "d",
                explanation: "O AWS Organizations não oferece acesso mais rápido ao AWS Support."
            },
            {
                category: "TESTE 15: Questionário de Contas, Faturamento e Suporte",
                question: "Qual é a opção mais econômica para ter suporte por telefone, e-mail e chat 24 horas por dia, 7 dias por semana?",
                options: [
                    "Plano de Suporte Básico",
                    "Plano de suporte ao desenvolvedor",
                    "Enterprise Support Plan",
                    "Business Support Plan"
                ],
                correctAnswer: "d",
                explanation: "O Plano de Suporte Empresarial é a opção mais econômica que oferece suporte por telefone, e-mail e chat 24 horas por dia, 7 dias por semana."
            },
            {
                category: "TESTE 15: Questionário de Contas, Faturamento e Suporte",
                question: "O que você pode usar para estimar o custo de sua solução de arquitetura?",
                options: [
                    "Calculadora Mensal Simples/Calculadora de Preços",
                    "Relatórios de custo e uso",
                    "Custo total de propriedade (TCO)",
                    "Consultor de confiança"
                ],
                correctAnswer: "a",
                explanation: "A Calculadora Mensal Simples da AWS (agora Calculadora de Preços da AWS) é uma ferramenta on-line... que permite estimar o custo mensal."
            },
            {
                category: "TESTE 15: Questionário de Contas, Faturamento e Suporte",
                question: "O Plano de Suporte Empresarial vem com uma resposta de inatividade do sistema crítico para os negócios em menos de 15 minutos e oferece acesso a um Gerente Técnico de Contas...",
                options: [
                    "Verdadeiro",
                    "Falso"
                ],
                correctAnswer: "a",
                explanation: "O Plano de Suporte Empresarial vem com uma resposta de inatividade do sistema crítico... em menos de 15 minutos e oferece acesso a um Gerente Técnico de Contas."
            },
            {
                category: "TESTE 15: Questionário de Contas, Faturamento e Suporte",
                question: "Uma empresa não tem certeza se é ou não econômico migrar para a Nuvem AWS. Qual serviço pode ajudar...?",
                options: [
                    "Calculadora Mensal Simples",
                    "Calculadora de preços",
                    "Painel de faturamento",
                    "Explorador de custo"
                ],
                correctAnswer: "b",
                explanation: "A Calculadora de preços da AWS é um serviço baseado na web que você pode usar para criar estimativas de custo adequadas aos seus casos de uso da AWS."
            },
            {
                category: "TESTE 15: Questionário de Contas, Faturamento e Suporte",
                question: "Do que os grupos de recursos dependem para agrupar seus recursos?",
                options: [
                    "Rótulos",
                    "Categorias",
                    "Tags",
                    "Adesivos"
                ],
                correctAnswer: "c",
                explanation: "Você pode atribuir metadados aos seus recursos da AWS na forma de tags. As tags podem ajudá-lo a gerenciar, identificar, organizar, pesquisar e filtrar recursos."
            },
            {
                category: "TESTE 15: Questionário de Contas, Faturamento e Suporte",
                question: "O que você pode usar para receber alertas quando seus custos e uso estiverem excedendo ou com previsão de que excedam o valor do orçamento?",
                options: [
                    "Alarmes de faturamento do CloudWatch",
                    "AWS Budgets",
                    "Relatórios de custo e uso",
                    "Painel de faturamento"
                ],
                correctAnswer: "b",
                explanation: "O AWS Budgets oferece a capacidade de definir orçamentos personalizados que alertam quando seus custos ou uso excedem (ou estão previstos para exceder)."
            },
            {
                category: "TESTE 15: Questionário de Contas, Faturamento e Suporte",
                question: "Uma empresa gostaria de escolher o melhor Plano de Poupança e prever seu custo nos próximos 3 meses. Qual serviço da AWS pode ajudar?",
                options: [
                    "Relatórios de custo e uso",
                    "Budgets",
                    "Cost Explorer",
                    "Forecast"
                ],
                correctAnswer: "c",
                explanation: "O Explorador de Custos pode ser usado para prever o uso de até 12 meses... Também pode ser usado para escolher um Plano de Poupança ideal."
            },
            {
                category: "TESTE 15: Questionário de Contas, Faturamento e Suporte",
                question: "Qual das opções a seguir usa machine learning para recomendar os recursos ideais da AWS e, portanto, reduz os custos?",
                options: [
                    "Trusted Advisor",
                    "Budgets",
                    "Cost Explorer",
                    "Otimizador de computação (Compute Optimizer)"
                ],
                correctAnswer: "d",
                explanation: "O AWS Compute Optimizer recomenda recursos ideais da AWS para suas cargas de trabalho... usando machine learning."
            },

            // TESTE 16
            {
                category: "TESTE 16: PREÇO",
                question: "Quais serviços são gratuitos para uso na AWS?",
                options: [
                    "IAM, VPC, faturamento consolidado e Elastic Beanstalk",
                    "Elastic Beanstalk, CloudFormation, grupos do Auto Scaling e Lambda",
                    "SNS, SQS, IAM, VPC",
                    "Todos os serviços têm um nível gratuito incluído"
                ],
                correctAnswer: "a",
                explanation: "Esses serviços são gratuitos. Tenha cuidado, os recursos criados no Elastic Beanstalk (assim como no CloudFormation e nos grupos do Auto Scaling) não são gratuitos."
            },
            {
                category: "TESTE 16: PREÇO",
                question: "A definição de preço do CloudFront é a mesma em todas as regiões geográficas.",
                options: [
                    "Verdadeiro",
                    "Falso"
                ],
                correctAnswer: "b",
                explanation: "A definição de preço do CloudFront é diferente em diferentes regiões geográficas."
            },
            {
                category: "TESTE 16: PREÇO",
                question: "Quando você reserva, quanto maior o pagamento adiantado, menor o desconto.",
                options: [
                    "Verdadeiro",
                    "Falso, o pagamento adiantado não importa no desconto",
                    "Falso, quanto maior o adiantamento, maior o desconto"
                ],
                correctAnswer: "c",
                explanation: "Quando o pagamento adiantado é maior, o desconto é maior."
            },
            {
                category: "TESTE 16: PREÇO",
                question: "Qual das opções a seguir NÃO é um fator de preço no S3?",
                options: [
                    "Classe de armazenamento",
                    "Transferência de dados para o S3",
                    "Tamanho dos objetos",
                    "Tipo de solicitações"
                ],
                correctAnswer: "b",
                explanation: "Transferência de dados de entrada na região do S3 é gratuita."
            },
            {
                category: "TESTE 16: PREÇO",
                question: "Os snapshots do EBS têm custo adicional em GB por mês.",
                options: [
                    "Verdadeiro",
                    "Falso"
                ],
                correctAnswer: "a",
                explanation: "O armazenamento de dados adicionado pelos snapshots do EBS é adicionado ao custo em GB por mês aos preços do EBS."
            },
            {
                category: "TESTE 16: PREÇO",
                question: "Qual das opções a seguir pode fornecer até 66% de desconto em comparação com Sob demanda... e oferece a possibilidade de alterar o tipo de família de instâncias do EC2?",
                options: [
                    "Instâncias spot",
                    "Instâncias reservadas padrão",
                    "Planos de poupança de computação",
                    "Planos de economia de instância do EC2"
                ],
                correctAnswer: "c",
                explanation: "Os Compute Savings Plans oferecem mais flexibilidade e ajudam a reduzir seus custos em até 66%... Esses planos se aplicam automaticamente ao uso de instâncias do EC2, independentemente da família de instâncias..."
            },
            {
                category: "TESTE 16: PREÇO",
                question: "Você está executando uma instância do EC2 do Linux sob demanda, qual é o tempo aplicado em relação ao faturamento?",
                options: [
                    "Pagamento por minuto",
                    "Pagamento por hora",
                    "Pagamento por dia",
                    "Pagamento por segundo"
                ],
                correctAnswer: "d",
                explanation: "Com as instâncias do EC2 do Linux, você paga por segundo de capacidade computacional. Há também um mínimo de 60s de uso."
            },
            {
                category: "TESTE 16: PREÇO",
                question: "Qual modelo de definição de preço permite minimizar riscos, gerenciar orçamentos de forma previsível e cumprir requisitos de longo prazo...?",
                options: [
                    "Pague conforme o uso",
                    "Pague menos à medida que a AWS cresce",
                    "Pague menos usando mais",
                    "Economize ao reservar"
                ],
                correctAnswer: "d",
                explanation: "As reservas estão disponíveis para EC2, DynamoDB, ElastiCache, RDS e Redshift. As reservas permitem minimizar riscos, gerenciar orçamentos de forma previsível."
            },
            {
                category: "TESTE 16: PREÇO",
                question: "Qual opção de preço RDS é a mais econômica se você precisar de capacidade por 3 anos?",
                options: [
                    "Sob demanda",
                    "Instâncias spot",
                    "Instâncias dedicadas",
                    "Instâncias reservadas"
                ],
                correctAnswer: "d",
                explanation: "As instâncias reservadas são boas e mais econômicas... para cargas de trabalho longas. Você pode reservar instâncias por 1 ou 3 anos no RDS."
            },

            // TESTE 17
            {
                category: "TESTE 17: QUESTIONÁRIO DE IDENTIDADE AVANÇADO",
                question: "Uma empresa gostaria de usar o Microsoft Active Directory local para se conectar aos recursos da AWS. Qual serviço ele pode usar?",
                options: [
                    "Serviços de Diretório",
                    "Central de Identidade do IAM (IAM Identity Center)",
                    "Conexão direta (Direct Connect)",
                    "Cognito"
                ],
                correctAnswer: "a",
                explanation: "O AWS Directory Service facilita a configuração e a execução de diretórios na Nuvem AWS ou a conexão de seus recursos da AWS a um Microsoft Active Directory local existente."
            },
            {
                category: "TESTE 17: QUESTIONÁRIO DE IDENTIDADE AVANÇADO",
                question: "Qual serviço da AWS permite que você crie credenciais temporárias de privilégios limitados para seus recursos da AWS?",
                options: [
                    "Central de Identidade do IAM (IAM Identity Center)",
                    "Serviço de Token de Segurança (STS) (Security Token Service)",
                    "AWS Directory Services",
                    "Amazon Cognito"
                ],
                correctAnswer: "b",
                explanation: "O AWS Security Token Service (AWS STS) é um serviço da web que permite solicitar credenciais temporárias de privilégio limitado."
            },
            {
                category: "TESTE 17: QUESTIONÁRIO DE IDENTIDADE AVANÇADO",
                question: "Uma empresa acabou de criar um novo aplicativo móvel e deseja adicionar um controle de acesso, entrada e inscrição de usuário... Qual serviço da AWS ele pode usar?",
                options: [
                    "IAM",
                    "Cognito",
                    "Serviços de Diretório (Directory Services)",
                    "Central de Identidade do IAM (IAM Identity Center)"
                ],
                correctAnswer: "b",
                explanation: "O Amazon Cognito permite que você adicione cadastro, login e controle de acesso de usuários aos seus aplicativos web e móveis de forma rápida e fácil."
            },
            {
                category: "TESTE 17: QUESTIONÁRIO DE IDENTIDADE AVANÇADO",
                question: "Uma empresa gostaria de gerenciar centralmente o acesso a várias contas e aplicativos de negócios da AWS. Qual serviço ele pode usar?",
                options: [
                    "Organizações (Organizations)",
                    "Cognito",
                    "Serviço de Diretório (Directory Service)",
                    "Central de Identidade do IAM"
                ],
                correctAnswer: "d",
                explanation: "O AWS IAM Identity Center é um serviço da AWS que permite que você facilite o gerenciamento centralizado do acesso a várias contas e aplicativos de negócios da AWS."
            },

            // TESTE 18 (Corrigido de 17)
            {
                category: "TESTE 18: OUTROS SERVIÇOS",
                question: "Você gostaria de acessar aplicativos da área de trabalho por meio de um navegador. Qual serviço da AWS você usaria?",
                options: [
                    "Postos avançados (Outposts)",
                    "WorkSpaces",
                    "AppStream 2.0",
                    "Conexão de instância do EC2 (EC2 Instance Connect)"
                ],
                correctAnswer: "c",
                explanation: "O Amazon AppStream 2.0 é um aplicativo não persistente totalmente gerenciado e um serviço de streaming de desktop que fornece aos usuários acesso instantâneo a seus aplicativos de desktop de qualquer lugar."
            },
            {
                category: "TESTE 18: OUTROS SERVIÇOS",
                question: "Qual serviço da AWS pode ser usado para testar seu aplicativo em navegadores de desktop e dispositivos móveis reais?",
                options: [
                    "Núcleo de IoT (IoT Core)",
                    "AppStream 2.0",
                    "WorkSpaces",
                    "Farm de dispositivos (Device Farm)"
                ],
                correctAnswer: "d",
                explanation: "O AWS Device Farm é um serviço de teste de aplicativos que permite melhorar a qualidade de seus aplicativos web e móveis testando-os em uma ampla variedade de navegadores de desktop e dispositivos móveis reais."
            },
            {
                category: "TESTE 18: OUTROS SERVIÇOS",
                question: "Qual serviço da AWS é sem servidor e permite conectar bilhões de dispositivos à Nuvem AWS?",
                options: [
                    "Gateway de trânsito (Transit Gateway)",
                    "Ligar (Connect)",
                    "Transcodificador elástico (Elastic Transcoder)",
                    "Núcleo de IoT (IoT Core)"
                ],
                correctAnswer: "d",
                explanation: "O AWS IoT Core permite conectar dispositivos IoT com segurança à Nuvem AWS... sem a necessidade de provisionar ou gerenciar servidores."
            },
            {
                category: "TESTE 18: OUTROS SERVIÇOS",
                question: "O CloudEndure Disaster Recovery é usado para automatizar centralmente backups..., enquanto o AWS Backup é usado para recuperar servidores...",
                options: [
                    "Verdadeiro",
                    "Falso"
                ],
                correctAnswer: "b",
                explanation: "O AWS Backup é um serviço de backup centralizado... O CloudEndure Disaster Recovery minimiza o tempo de inatividade... fornecendo recuperação rápida e confiável."
            },
            {
                category: "TESTE 18: OUTROS SERVIÇOS",
                question: "Uma empresa híbrida gostaria de provisionar desktops para seus funcionários... Qual serviço da AWS pode ajudar?",
                options: [
                    "WorkSpaces",
                    "AppStream 2.0",
                    "VPN site a site",
                    "Sumerian"
                ],
                correctAnswer: "a",
                explanation: "O Amazon WorkSpaces é um serviço de desktop na nuvem seguro e totalmente gerenciado. Você pode usar o Amazon WorkSpaces para provisionar desktops Windows ou Linux."
            },

            // TESTE 19 (Corrigido de 18)
            {
                category: "TESTE 19: ARQUITETURA E ECOSSISTEMA DA AWS",
                question: "O Auto Scaling no EC2 e no DynamoDB são exemplos de?",
                options: [
                    "Escala horizontal",
                    "Escala vertical"
                ],
                correctAnswer: "a",
                explanation: "O Auto Scaling no EC2 permite que você tenha o número certo de instâncias... O Auto Scaling no DynamoDB ajusta automaticamente a capacidade... Ambos são exemplos de escala horizontal."
            },
            {
                category: "TESTE 19: ARQUITETURA E ECOSSISTEMA DA AWS",
                question: "O AWS Trusted Advisor pode fornecer orientação em relação aos 6 pilares do Well-Architected e às melhores práticas de arquitetura.",
                options: [
                    "Verdadeiro",
                    "Falso"
                ],
                correctAnswer: "b",
                explanation: "O AWS Well-Architected Tool ajuda você a analisar o estado de suas cargas de trabalho... Baseia-se nos 6 pilares... O AWS Trusted Advisor é uma ferramenta online que fornece orientação em tempo real (otimização de custos, desempenho, segurança, etc.)."
            },
            {
                category: "TESTE 19: ARQUITETURA E ECOSSISTEMA DA AWS",
                question: "Quais dos seguintes são os princípios de design de eficiência de desempenho?",
                options: [
                    "Torne-se global em minutos e experimente com mais frequência",
                    "Analise e atribua despesas e pare de gastar dinheiro em operações de data center",
                    "Faça mudanças frequentes, pequenas e reversíveis e antecipe o fracasso",
                    "Automatize as melhores práticas de segurança e mantenha as pessoas longe dos dados"
                ],
                correctAnswer: "a",
                explanation: "Os princípios de design de eficiência de desempenho incluem: democratizar tecnologias avançadas, tornar-se global em minutos, usar arquitetura sem servidor, experimentar com mais frequência, simpatia mecânica."
            },
            {
                category: "TESTE 19: ARQUITETURA E ECOSSISTEMA DA AWS",
                question: "Qual das opções a seguir NÃO é do tipo Rede de Parceiros da AWS (APN)?",
                options: [
                    "Parceiros de tecnologia do APN",
                    "Parceiros de serviços do APN",
                    "Parceiros de consultoria do APN",
                    "Parceiros de treinamento do APN"
                ],
                correctAnswer: "b",
                explanation: "Isso é uma distração. Esse tipo de rede de parceiros da AWS não existe."
            },
            {
                category: "TESTE 19: ARQUITETURA E ECOSSISTEMA DA AWS",
                question: "Testar procedimentos de recuperação, interromper a capacidade de adivinhação e gerenciar alterações na automação são princípios de design de eficiência de desempenho.",
                options: [
                    "Verdadeiro",
                    "Falso"
                ],
                correctAnswer: "b",
                explanation: "Testar procedimentos de recuperação... são princípios de design de confiabilidade."
            },
            {
                category: "TESTE 19: ARQUITETURA E ECOSSISTEMA DA AWS",
                question: "Qual serviço da AWS é a chave para a excelência operacional?",
                options: [
                    "CloudFormation",
                    "EC2",
                    "OpsWork",
                    "CodeDeploy"
                ],
                correctAnswer: "a",
                explanation: "O CloudFormation é um serviço essencial para a Excelência Operacional à medida que prepara, opera e evolui, mas também executa operações como código."
            },
            {
                category: "TESTE 19: ARQUITETURA E ECOSSISTEMA DA AWS",
                question: "O AWS Cost Explorer e o AWS Trusted Advisor são exemplos de serviços de qual pilar do Well-Architected Framework?",
                options: [
                    "Segurança",
                    "Excelência Operacional",
                    "Otimização de custos",
                    "Eficiência de desempenho"
                ],
                correctAnswer: "c",
                explanation: "O AWS Cost Explorer e o AWS Trusted Advisor são exemplos de serviços de otimização de custos."
            },
            {
                category: "TESTE 19: ARQUITETURA E ECOSSISTEMA DA AWS",
                question: "A implementação de grupos de segurança, NACLs, KMS ou CloudTrail reflete qual pilar do Well-Architected Framework?",
                options: [
                    "Confiabilidade",
                    "Eficiência de desempenho",
                    "Segurança",
                    "Otimização de custos"
                ],
                correctAnswer: "c",
                explanation: "O pilar Segurança inclui a capacidade de proteger informações, sistemas e ativos."
            },
        // ==============================================================
            // SIMULADO OFICIAL AWS (20 Questões) - ADICIONADO AQUI
        // ==============================================================
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "1. Um usuário precisa descobrir, classificar e proteger automaticamente dados sigilosos armazenados no Amazon S3. Qual serviço da AWS pode atender a esses requisitos?", options: ["A. Amazon Inspector", "B. Amazon Macie", "C. Amazon GuardDuty", "D. AWS Secrets Manager"], correctAnswer: "b", explanation: "O Macie é um serviço automatizado de avaliação de segurança que ajuda a aprimorar a segurança e a conformidade dos aplicativos implantados na AWS." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "2. Quais são os benefícios de usar a Nuvem AWS para empresas com clientes em muitos países ao redor do mundo? (Selecione DUAS.)", options: ["A. As empresas podem implantar aplicativos em várias regiões AWS para reduzir a latência.", "B. O Amazon Translate traduz automaticamente interfaces de sites de terceiros em vários idiomas.", "C. O Amazon CloudFront tem vários locais de borda em todo o mundo para reduzir a latência.", "D. O Amazon Comprehend permite que os usuários criem aplicativos que podem responder às solicitações de usuários em vários idiomas.", "E. O Elastic Load Balancing pode distribuir o tráfego na Web de aplicativos para várias regiões AWS em todo o mundo, o que reduz a latência."], correctAnswer: ["a", "c"], multiSelectExplicit: true, explanation: "O uso de regiões em todo o mundo melhorará o desempenho global de um aplicativo e reduzirá a latência para os usuários. O CloudFront é um serviço da rede de entrega de conteúdo (CDN) global que envia dados, vídeos, aplicativos e APIs aos visualizadores, de forma segura, com baixa latência e alta velocidade de transferência." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "3. Uma empresa quer criar um aplicativo de aprendizagem para estudantes. O aplicativo deve dar aos alunos a opção de escolher um botão para que o texto seja lido em voz alta para eles. Qual serviço de machine learning da AWS atenderá a esse requisito?", options: ["A. Amazon Transcribe", "B. Amazon Polly", "C. Amazon Translate", "D. Amazon Textract"], correctAnswer: "b", explanation: "O Amazon Polly é um serviço de machine learning que converte texto em fala. Esse serviço oferece a capacidade de ler texto em voz alta." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "4. Qual serviço da AWS identifica grupos de segurança que permitem acesso irrestrito aos recursos da AWS de um usuário?", options: ["A. AWS Trusted Advisor", "B. AWS Identity and Access Management (IAM)", "C. Amazon CloudWatch", "D. AWS CloudTrail"], correctAnswer: "a", explanation: "O Trusted Advisor verifica em grupos de segurança rules que permitam acesso irrestrito a um recurso. O acesso irrestrito aumenta as oportunidades para atividades maliciosas." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "5. Qual serviço da AWS permite que os clientes comprem capacidade não utilizada do Amazon EC2 a uma taxa com desconto frequente?", options: ["A. Instâncias reservadas", "B. Instâncias sob demanda", "C. Instâncias dedicadas", "D. Spot Instances"], correctAnswer: "d", explanation: "Com as Spot Instances, você pode acessar a capacidade não utilizada do EC2 com descontos significativos." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "6. Qual é o plano MÍNIMO do AWS Support que fornece suporte técnico por meio de chamadas telefônicas?", options: ["A. Enterprise", "B. Business", "C. Desenvolvedor", "D. Basic"], correctAnswer: "b", explanation: "Você pode ligar ou conversar com o suporte técnico usando o plano Business Support ou Enterprise Support. O plano Business Support é o plano mínimo que fornece esse recurso." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "7. Uma empresa necessita de um banco de dados relacional na AWS que registre os pedidos de novos clientes em um site. Qual serviço ou recurso da AWS atenderá a esse requisito?", options: ["A. AWS Global Accelerator", "B. Amazon DynamoDB", "C. Amazon Aurora", "D. Amazon Elastic Block Store (Amazon EBS)"], correctAnswer: "c", explanation: "O Aurora é um banco de dados relacional compatível com MySQL e PostgreSQL, e foi criado para a nuvem." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "8. Uma equipe de desenvolvimento de aplicações precisa de uma solução que envie um alerta para toda a equipe se um teste de garantia de qualidade falhar. Qual serviço?", options: ["A. Amazon Connect", "B. Amazon EventBridge", "C. Amazon Simple Queue Service (Amazon SQS)", "D. Amazon Simple Notification Service (Amazon SNS)"], correctAnswer: "d", explanation: "O Amazon SNS é um serviço usado para entregar publicações aos assinantes. Você pode usar o Amazon SNS para enviar notificações a assinantes de um tópico." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "9. Quais componentes de credencial são necessários para obter acesso programático a uma conta da AWS? (Selecione DUAS.)", options: ["A. Uma ID de chave de acesso", "B. Uma chave primária", "C. Uma chave de acesso secreta", "D. Uma ID de usuário", "E. Uma chave secundária"], correctAnswer: ["a", "c"], multiSelectExplicit: true, explanation: "O acesso programático requer uma ID de chave de acesso e uma chave de acesso secreta que pode ser atribuída a um usuário da AWS." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "10. Um usuário implanta uma instância de banco de dados do Amazon RDS em várias zonas de disponibilidade. Essa estratégia envolve qual pilar do AWS Well-Architected Framework?", options: ["A. Eficiência de desempenho", "B. Confiabilidade", "C. Otimização de custos", "D. Segurança"], correctAnswer: "b", explanation: "O pilar de confiabilidade engloba a capacidade de uma carga de trabalho de executar sua função pretendida corretamente. A implantação do Amazon RDS em várias zonas de disponibilidade suporta a meta de confiabilidade." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "11. Quais são as vantagens de implantar um aplicativo com instâncias do Amazon EC2 em várias zonas de disponibilidade? (Selecione DUAS.)", options: ["A. Prevenção de um único ponto de falha", "B. Redução dos custos operacionais", "C. Atender usuários entre regiões com baixa latência", "D. Aumento da disponibilidade do aplicativo", "E. Aumento da carga do aplicativo"], correctAnswer: ["a", "d"], multiSelectExplicit: true, explanation: "A implantação em várias zonas de disponibilidade evita um único ponto de falha e aumenta a disponibilidade geral do aplicativo." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "12. Quais das funcionalidades são características do Amazon S3? (Selecione DUAS.)", options: ["A. Um sistema de arquivos global", "B. Um armazenamento de objetos", "C. Um armazenamento de arquivos local", "D. Um sistema de arquivos de rede", "E. Um sistema de armazenamento durável"], correctAnswer: ["b", "e"], multiSelectExplicit: true, explanation: "Amazon S3 é um serviço de armazenamento de objetos altamente durável." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "13. Empresa quer migrar servidor Linux on-premises com Oracle DB para EC2. Qual serviço usar para a migração do servidor?", options: ["A. AWS Database Migration Service (AWS DMS)", "B. AWS Migration Hub", "C. AWS Application Migration Service (AWS MGN)", "D. AWS Application Discovery Service"], correctAnswer: "c", explanation: "O AWS MGN é uma solução “lift-and-shift” automatizada que pode migrar servidores físicos e quaisquer bancos de dados ou aplicativos neles para instâncias do EC2." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "14. Quais tarefas são de responsabilidade do cliente no modelo compartilhado? (Selecione DUAS.)", options: ["A. Corrigir o SO do AWS Lambda.", "B. Instalar patches nas instâncias RDS.", "C. Controlar acesso físico ao data center.", "D. Configurar usuários IAM com menor privilégio.", "E. Configurar bucket S3 para acesso público."], correctAnswer: ["d", "e"], multiSelectExplicit: true, explanation: "O cliente define os usuários do IAM e as políticas de acesso (menor privilégio) e é responsável pela configuração de seus recursos, como permissões de bucket S3." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "15. Empresa quer conexão consistente e privada do datacenter on-premises com a AWS. Qual serviço?", options: ["A. AWS Client VPN", "B. Amazon Connect", "C. AWS Direct Connect", "D. AWS Site-to-Site VPN"], correctAnswer: "c", explanation: "O Direct Connect vincula sua rede interna a um local do Direct Connect por meio de um cabo de fibra óptica Ethernet padrão, oferecendo conexão consistente e privada." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "16. Empresa hospeda site estático em S3. Qual serviço para menor latência e altas velocidades de transferência?", options: ["A. AWS Elastic Beanstalk", "B. Amazon DynamoDB Accelerator (DAX)", "C. Amazon Route 53", "D. Amazon CloudFront"], correctAnswer: "d", explanation: "O CloudFront (CDN) acelera a distribuição de conteúdo estático armazenando-o em cache em locais de borda próximos aos usuários." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "17. Empresa exige conexão criptografada entre on-premises e AWS usando a internet existente. Qual solução?", options: ["A. AWS Direct Connect", "B. Amazon Connect", "C. Amazon CloudFront", "D. AWS Site-to-Site VPN"], correctAnswer: "d", explanation: "O Site-to-Site VPN cria um caminho de rede criptografado entre sua rede on-premises e sua rede na nuvem AWS sobre a conexão de internet existente." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "18. Como a AWS cobra pelo uso do AWS Lambda após o nível gratuito? (Selecione DUAS.)", options: ["A. Pelo tempo de execução da função", "B. Pelo número de versões da função", "C. Pelo número de solicitações feitas à função", "D. Pela linguagem de programação usada", "E. Pelo número total de funções na conta"], correctAnswer: ["a", "c"], multiSelectExplicit: true, explanation: "As cobranças do Lambda dependem do número de solicitações para suas funções e do tempo (duração) que leva para que seu código seja executado." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "19. Empresa com várias contas departamentais quer centralizar governança e consolidar pagamentos. Como?", options: ["A. Usando AWS Cloud Map.", "B. Criando uma organização no AWS Organizations e convidando as contas.", "C. Usando AWS Systems Manager OpsCenter.", "D. Usando a página AWS Cost and Usage Reports."], correctAnswer: "b", explanation: "O Organizations fornece governança e faturamento centralizados para um ambiente da AWS, incluindo várias contas." },
        { category: "SIMULADO OFICIAL AWS (20Q)", question: "20. Qual serviço da AWS deve ser usado para implementar criptografia em trânsito?", options: ["A. AWS Certificate Manager (ACM)", "B. AWS Resource Access Manager (AWS RAM)", "C. AWS Shield", "D. AWS Security Hub"], correctAnswer: "a", explanation: "O ACM é um serviço usado para criar, armazenar e renovar certificados SSL/TLS públicos e privados, usados para implementar criptografia em trânsito (TLS)." 
        },

        { category: "SIMULADO TUTORIALS DOJO",
        question: "1. Qual das alternativas a seguir é uma característica válida de um Grupo do IAM?",
        options: [
            "Um grupo pode conter muitos usuários e um usuário pode pertencer a vários grupos.",
            "Não há limite para o número de grupos que você pode ter.",
            "Há um grupo padrão que inclui automaticamente todos os usuários na conta da AWS.",
            "Os grupos podem ser aninhados."
        ],
        correctAnswer: "a",
        explanation: "Um grupo do IAM é uma coleção de usuários. Um grupo pode conter muitos usuários, e um usuário pode pertencer a vários grupos. Grupos não podem ser aninhados e há limites no número de grupos."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "2. Qual dos seguintes componentes da infraestrutura global da AWS é composto por um ou mais datacenters discretos, cada um com energia, rede e conectividade redundantes e alojados em instalações separadas?",
        options: [
            "Região da AWS",
            "VPC",
            "Localização da borda",
            "Zona de disponibilidade"
        ],
        correctAnswer: "d",
        explanation: "As zonas de disponibilidade consistem em um ou mais data centers discretos, cada um com energia, rede e conectividade redundantes, alojados em instalações separadas."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "3. Entre os seguintes serviços, qual é o mais adequado para armazenar os resultados de consultas de banco de dados SQL com uso intensivo de E/S para melhorar o desempenho do aplicativo?",
        options: [
            "AWS IoT Greengrass",
            "Amazon ElastiCache",
            "Amazon CloudFront",
            "Acelerador do Amazon DynamoDB (DAX)"
        ],
        correctAnswer: "b",
        explanation: "O cache na memória fornecido pelo Amazon ElastiCache pode ser usado para melhorar significativamente a latência para cargas de trabalho de aplicativos com uso intenso de leitura, como os resultados de consultas de banco de dados com uso intensivo de E/S."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "4. No modelo de responsabilidade compartilhada da AWS, de quem é a responsabilidade de corrigir o sistema operacional host de uma instância do Amazon EC2?",
        options: [
            "AWS",
            "Nem a AWS nem o cliente",
            "Cliente",
            "Tanto a AWS quanto o cliente"
        ],
        correctAnswer: "a",
        explanation: "A AWS opera, gerencia e controla os componentes do sistema operacional host e da camada de virtualização. O cliente assume a responsabilidade e o gerenciamento do sistema operacional convidado (guest OS)."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "5. Qual das opções a seguir abaixo é de responsabilidade exclusiva do cliente de acordo com o modelo de responsabilidade compartilhada da AWS?",
        options: [
            "Gerenciamento de configuração",
            "Proteção de serviço e comunicações ou segurança de zona",
            "Conscientização e treinamento",
            "Aplicação de patch do sistema operacional host"
        ],
        correctAnswer: "b",
        explanation: "Controles Específicos do Cliente, como Proteção de Serviço e Comunicações ou Segurança de Zona, são de responsabilidade exclusiva do cliente com base no aplicativo que ele está implantando."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "6. Qual das opções a seguir fornece soluções de software hospedadas ou integradas à plataforma da AWS, que podem incluir fornecedores independentes de software (ISVs), SaaS, PaaS, ferramentas de desenvolvedor, gerenciamento e fornecedores de segurança?",
        options: [
            "Suporte de concierge",
            "Gerenciamento técnico de contas",
            "Parceiros de consultoria da rede de parceiros da AWS",
            "Parceiros de tecnologia da rede de parceiros da AWS"
        ],
        correctAnswer: "d",
        explanation: "Os parceiros de tecnologia da APN fornecem soluções de software hospedadas ou integradas à plataforma da AWS, incluindo ISVs, SaaS, PaaS, etc."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "7. Uma empresa está planejando adotar uma arquitetura de nuvem híbrida com a AWS. Qual das seguintes opções eles podem usar para ajudá-los a estimar seus custos?",
        options: [
            "Explorador de custos da AWS",
            "Faturamento Consolidado",
            "Tag de alocação de custos",
            "Calculadora de preços da AWS"
        ],
        correctAnswer: "d",
        explanation: "Para estimar uma fatura, use a Calculadora de preços da AWS. Você pode inserir seus recursos planejados por serviço, e a Calculadora de preços fornece um custo estimado por mês."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "8. Em conformidade com a lei federal da Lei Sarbanes-Oxley (SOX), uma empresa... é obrigada a fornecer relatórios SOC 1 e SOC 2... Onde estão localizados esses documentos de conformidade da AWS?",
        options: [
            "AWS GovCloud",
            "Gerenciador de certificados da AWS",
            "Gerenciador de auditoria da AWS",
            "Artefato da AWS"
        ],
        correctAnswer: "d",
        explanation: "O AWS Artifact é o recurso central ideal para obter informações relacionadas à conformidade. Ele fornece acesso sob demanda aos relatórios de segurança e conformidade da AWS, como relatórios SOC e PCI."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "9. Que tipo de Elastic Load Balancer permite que você encaminhe a solicitação recebida para uma função do Lambda como destino?",
        options: [
            "Balanceador de Carga de Aplicativos",
            "Balanceador de carga de gateway e balanceador de carga de rede",
            "Balanceador de carga de rede",
            "Balanceador de carga do gateway"
        ],
        correctAnswer: "a",
        explanation: "Com o Application Load Balancer, você pode registrar suas funções do Lambda como destinos e configurar uma regra de ouvinte para encaminhar solicitações ao grupo de destino para sua função do Lambda."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "10. Qual serviço da AWS é adequado para iniciar um banco de dados OLTP MySQL altamente escalável?",
        options: [
            "Amazon DynamoDB",
            "Amazon Redshift",
            "Amazon Aurora",
            "Fluxo de tempo da Amazon"
        ],
        correctAnswer: "c",
        explanation: "O Amazon Aurora é um banco de dados relacional compatível com MySQL e PostgreSQL criado para a nuvem, totalmente gerenciado pelo RDS, e oferece alta performance e disponibilidade com até 15 réplicas de leitura."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "11. Como a empresa pode atingir esse objetivo (transformação organizacional focada no cliente) seguindo o AWS Cloud Adoption Framework (CAF)? (Selecione DOIS.)",
        options: [
            "Faça a transição e atualize a infraestrutura legada por meio de esforço de migração e modernização.",
            "Empregue uma plataforma robusta de dados e análises para gerar insights acionáveis.",
            "Adote metodologias ágeis para melhoria contínua e inovação rápida.",
            "Introduzir novos produtos e modelos de receita.",
            "Reestruture as equipes para priorizar abordagens focadas no produto e orientadas para o fluxo de valor."
        ],
        correctAnswer: ["c", "e"],
        multiSelectExplicit: true,
        explanation: "A reestruturação das equipes para priorizar abordagens focadas no produto e a adoção de metodologias ágeis promovem a colaboração, o alinhamento com os objetivos estratégicos e a melhoria contínua."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "12. Jogadores da Europa e da Ásia experimentam alta latência... Como a empresa pode reduzir a latência e melhorar a experiência de jogo para jogadores nessas regiões?",
        options: [
            "Implante servidores de jogos adicionais na Europa e na Ásia",
            "Use o dimensionamento automático para os servidores de jogos na região Leste dos EUA (Norte da Virgínia).",
            "Utilize o AWS Direct Connect para estabelecer conectividade de rede dedicada.",
            "Implemente o Amazon CloudFront como uma solução de entrega de conteúdo."
        ],
        correctAnswer: "a",
        explanation: "Ao hospedar servidores de jogos geograficamente próximos à base de jogadores, a empresa pode reduzir significativamente a latência. A distância física é o maior fator."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "13. Quais dos seguintes são considerados serviços regionais na AWS? (Selecione DOIS.)",
        options: [
            "Amazon Route 53",
            "Amazon EC2",
            "Amazon EFS",
            "Serviço de token de segurança da AWS",
            "Lote da AWS"
        ],
        correctAnswer: ["c", "e"],
        multiSelectExplicit: true,
        explanation: "O AWS Batch e o Amazon EFS são serviços regionais. Route 53 e STS são globais. Instâncias EC2 são zonais."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "14. Qual das alternativas a seguir é verdadeira sobre como a AWS diminui o tempo de provisionamento de seus recursos de TI?",
        options: [
            "Ele fornece serviço expresso para entregar seus servidores aos seus data centers rapidamente.",
            "Ele fornece um sistema automatizado de solicitação e atendimento de recursos de TI de fornecedores terceirizados.",
            "Ele fornece várias maneiras de provisionar recursos de Tl programaticamente.",
            "Ele fornece uma plataforma de tíquetes de TI com inteligência artificial para atender às solicitações de recursos."
        ],
        correctAnswer: "c",
        explanation: "A AWS fornece várias maneiras e ferramentas para provisionar recursos de Tl de forma programática, como a AWS CLI, a API da AWS e o Console de Gerenciamento da AWS."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "15. Uma empresa... não tem um funcionário com experiência relacionada à AWS. Qual dos seguintes canais da AWS pode ajudar a empresa a projetar, arquitetar, criar, migrar e gerenciar suas cargas de trabalho?",
        options: [
            "Gerenciamento técnico de contas",
            "Parceiros de consultoria da rede de parceiros da AWS",
            "Parceiros de tecnologia da rede de parceiros da AWS",
            "AWS Marketplace"
        ],
        correctAnswer: "b",
        explanation: "Os parceiros de consultoria da APN são empresas de serviços profissionais que ajudam clientes de todos os portes a projetar, arquitetar, migrar ou criar novos aplicativos na AWS."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "16. O que a AWS faz quando um dispositivo de armazenamento chega ao fim de sua vida útil?",
        options: [
            "A AWS limpa as unidades e as envia de volta ao fabricante para adquirir uma nova",
            "A AWS segue um rigoroso processo de descomissionamento, conforme descrito nos procedimentos de conformidade",
            "A AWS simplesmente limpa o dispositivo e o descarta",
            "A AWS arquiva o dispositivo caso os clientes solicitem seus dados novamente"
        ],
        correctAnswer: "b",
        explanation: "Quando um dispositivo de armazenamento chega ao fim de sua vida útil, a AWS desativa a mídia usando técnicas detalhadas no NIST 800-88, seguindo um processo rigoroso."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "17. Qual das alternativas a seguir é verdadeira sobre os tempos de resposta do suporte técnico aprimorado do plano de suporte Enterprise na AWS? (Selecione DOIS.)",
        options: [
            "Fornece um suporte de tempo de resposta de 12 horas para orientação geral",
            "Fornece um suporte de tempo de resposta de 2 horas se o seu sistema de produção for prejudicado",
            "Fornece um suporte de tempo de resposta de 1 hora se o seu sistema de produção ficar inativo",
            "Fornece um suporte de tempo de resposta de 15 minutos se o seu sistema crítico para os negócios ficar inativo",
            "Fornece suporte a tempo de resposta de 48 horas para orientação geral"
        ],
        correctAnswer: ["c", "d"],
        multiSelectExplicit: true,
        explanation: "O plano Enterprise fornece resposta em <= 1 hora para sistema de produção inativo e <= 15 minutos para sistema crítico para os negócios inativo."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "18. Quando uma empresa usa a AWS e se desacopla de seu datacenter local, ela poderá ter quais dos seguintes benefícios? (Selecione DOIS.)",
        options: [
            "Reduza o tempo de lançamento no mercado.",
            "Pagamentos diferidos para suas despesas operacionais.",
            "Diminua seu TCO.",
            "Grandes descontos para servidores bare metal da Amazon.com.",
            "Substitua baixos custos variáveis por despesas de capital iniciais (CAPEX)."
        ],
        correctAnswer: ["a", "c"],
        multiSelectExplicit: true,
        explanation: "Ao desacoplar do data center, você pode diminuir seu Custo Total de Propriedade (TCO) e reduzir o tempo de lançamento no mercado (time to market) projetando e desenvolvendo novos projetos mais rapidamente."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "19. Há um requisito para iniciar um novo banco de dados na AWS em que o cliente assume a responsabilidade e o gerenciamento do sistema operacional convidado... Qual serviço o cliente deve usar?",
        options: [
            "Amazon EC2",
            "Amazon Aurora",
            "Amazon DynamoDB",
            "Banco de Dados de Documentos da Amazon"
        ],
        correctAnswer: "a",
        explanation: "Como você tem mais controle sobre sua instância do EC2, pode instalar qualquer banco de dados de sua preferência e gerenciar seu sistema operacional convidado, incluindo as atualizações e patches."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "20. Qual das alternativas a seguir é verdadeira em relação ao plano de suporte Business na AWS?",
        options: [
            "Fornece um suporte de tempo de resposta de 15 minutos se o seu sistema de produção ficar inativo",
            "Fornece um suporte de tempo de resposta de 1 hora se o seu sistema de produção for prejudicado",
            "Fornece um suporte de tempo de resposta de 1 hora se o seu sistema de produção ficar inativo",
            "Fornece um suporte de tempo de resposta de 15 minutos se o seu sistema crítico para os negócios ficar inativo"
        ],
        correctAnswer: "c",
        explanation: "O plano de suporte Business fornece um tempo de resposta de <= 1 hora se o seu sistema de produção ficar inativo (production system down)."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "21. Quais dos seguintes serviços combinam redes 5G com serviços de computação e armazenamento da AWS para o benefício de aplicativos móveis de alta performance?",
        options: [
            "Torre de controle da AWS",
            "AWS Amplify",
            "AWS Cloudshell",
            "Comprimento de onda da AWS"
        ],
        correctAnswer: "d",
        explanation: "O AWS Wavelength combina a alta largura de banda e a latência ultrabaixa das redes 5G com os serviços de computação e armazenamento da AWS."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "22. Para fins de auditoria... uma empresa precisa baixar documentos... como certificações ISO, relatórios do setor de cartões de pagamento (PCI) e... (SOC). Onde eles podem recuperar esses arquivos?",
        options: [
            "Gerenciador de certificados da AWS",
            "Consultor confiável da AWS",
            "Artefato da AWS",
            "AWS CloudTrail"
        ],
        correctAnswer: "c",
        explanation: "O AWS Artifact é o recurso central ideal para obter informações relacionadas à conformidade. Ele fornece acesso sob demanda aos relatórios de segurança e conformidade da AWS (SOC, PCI, ISO)."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "23. Qual serviço atua como firewall para suas instâncias do EC2?",
        options: [
            "VPC",
            "Grupo de Segurança",
            "ACL de rede",
            "Interface de rede elástica"
        ],
        correctAnswer: "b",
        explanation: "Um grupo de segurança atua como um firewall virtual para sua instância para controlar o tráfego de entrada e saída. Os grupos de segurança atuam no nível da instância."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "24. Qual dos seguintes canais compartilha uma coleção de ofertas para ajudá-lo a alcançar resultados de negócios específicos... por meio de compromissos pagos...?",
        options: [
            "Suporte de concierge",
            "Serviços profissionais da AWS",
            "Suporte empresarial da AWS",
            "Gerente técnico de contas da AWS"
        ],
        correctAnswer: "b",
        explanation: "O AWS Professional Services compartilha uma coleção de ofertas para ajudar você a alcançar resultados específicos relacionados à adoção da nuvem corporativa."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "25. Qual opção de compra de instância do Amazon EC2 permite que você aproveite a capacidade não utilizada do EC2... e oferece até 90% de desconto...?",
        options: [
            "Instância reservada conversível",
            "Instância reservada padrão",
            "Instância spot",
            "Anfitrião dedicado"
        ],
        correctAnswer: "c",
        explanation: "As instâncias spot do Amazon EC2 permitem que você aproveite a capacidade não utilizada do EC2 na Nuvem AWS. As instâncias spot estão disponíveis com um desconto de até 90% em comparação com os preços sob demanda."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "26. Qual das opções a seguir é mais adequada para balanceamento de carga de tráfego TCP, UDP e TLS e... capaz de lidar com milhões de solicitações por segundo, mantendo latências ultrabaixas?",
        options: [
            "Balanceador de carga de rede",
            "Balanceador de carga do gateway",
            "Balanceador de Carga de Aplicativos",
            "Nenhuma das opções acima"
        ],
        correctAnswer: "a",
        explanation: "Network Load Balancer - É mais adequado para balanceamento de carga de tráfego TCP, UDP e TLS em que é necessário um desempenho extremo. Opera na camada 4 e é capaz de lidar com milhões de solicitações por segundo."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "27. Quais das seguintes são vantagens da computação em nuvem? (Selecione DOIS.)",
        options: [
            "Descontos massivos para seus computadores... do site de compras online da Amazon.",
            "Negocie despesas de capital para despesas variáveis.",
            "Aumente a velocidade e a agilidade.",
            "Alcançar economias de escala mais baixas.",
            "Negocie despesas variáveis por despesas de capital."
        ],
        correctAnswer: ["b", "c"],
        multiSelectExplicit: true,
        explanation: "As seis vantagens são: 1. Negociar despesas de capital por despesas variáveis. 2. Beneficiar-se de enormes economias de escala. 3. Parar de adivinhar a capacidade. 4. Aumentar a velocidade e a agilidade. 5. Parar de gastar dinheiro executando data centers. 6. Tornar-se global em minutos."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "28. Qual serviço da AWS permite provisionar uma seção logicamente isolada da Nuvem AWS em que você pode executar recursos da AWS?",
        options: [
            "Amazon EC2",
            "Gateway de Internet",
            "Amazon VPC",
            "AWS Elastic Beanstalk"
        ],
        correctAnswer: "c",
        explanation: "A Amazon Virtual Private Cloud (Amazon VPC) permite provisionar uma seção logicamente isolada da Nuvem AWS, na qual você pode executar recursos da AWS em uma rede virtual definida por você."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "29. Qual das seguintes opções de compra de instâncias do Amazon EC2 pode ajudá-lo a atender aos requisitos de conformidade e reduzir custos, permitindo que você use suas licenças de software vinculadas ao servidor existentes?",
        options: [
            "Instância sob demanda",
            "Instância dedicada",
            "Instância reservada",
            "Anfitrião dedicado"
        ],
        correctAnswer: "d",
        explanation: "Um host dedicado do Amazon EC2 é um servidor físico... Os hosts dedicados podem ajudá-lo a atender aos requisitos de conformidade e reduzir custos, permitindo que você use suas licenças de software vinculadas ao servidor existentes."
    },
    {
        category: "SIMULADO TUTORIALS DOJO",
        question: "30. Uma empresa está planejando usar a Nuvem AWS para aumentar os recursos de seu datacenter local... Como uma empresa se beneficia do uso da AWS?",
        options: [
            "Substitua baixos custos variáveis por despesas iniciais de infraestrutura de capital",
            "Substitua altos custos variáveis por despesas iniciais de infraestrutura de capital",
            "Beneficie-se de grandes descontos no site de compras Amazon.com",
            "Beneficie-se de enormes economias de escala"
        ],
        correctAnswer: "d",
        explanation: "Como o uso de centenas de milhares de clientes é agregado na nuvem, provedores como a AWS podem obter economias de escala mais altas, o que se traduz em preços mais baixos de pagamento conforme o uso."
    },
        // ==============================================================
    // SIMULADO FABRÍCIO FELIX
    // ==============================================================
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "1. Qual serviço AWS ajudará uma empresa a identificar o usuário que deletou uma instância Amazon EC2 ontem?",
        options: ["Amazon CloudWatch", "AWS Trusted Advisor", "AWS CloudTrail", "Amazon Inspector"],
        correctAnswer: "c",
        explanation: "AWS CloudTrail é um serviço que permite rastrear a atividade do usuário e o uso da API em toda a conta AWS, essencial para identificar ações específicas como a exclusão de uma instância EC2.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "2. Uma empresa precisa de uma rede de entrega de conteúdo que forneça entrega segura de dados, vídeos, aplicativos e APIs para usuários globalmente com baixa latência e altas velocidades de transferência. Qual serviço AWS atende a esses requisitos?",
        options: ["Amazon CloudFront", "Elastic Load Balancing", "Amazon S3", "Amazon Elastic Transcoder"],
        correctAnswer: "a",
        explanation: "Amazon CloudFront é uma rede de entrega de conteúdo (CDN) que integra com outros serviços AWS para fornecer conteúdo com baixa latência e altas velocidades de transferência globalmente.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "3. O Amazon Elastic File System (Amazon EFS) e o Amazon FSx oferecem qual tipo de armazenamento?",
        options: ["Armazenamento de arquivo", "Armazenamento de objeto", "Armazenamento de bloco", "Armazenamento de instância"],
        correctAnswer: "a",
        explanation: "Tanto o Amazon EFS quanto o Amazon FSx oferecem soluções de armazenamento de arquivos, permitindo o acesso simultâneo a arquivos e pastas em uma rede.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "4. Uma empresa de varejo está migrando suas aplicações de infraestrutura de TI de on-premises para a AWS Cloud. Quais custos a empresa eliminará com essa migração? (Selecione DUAS.)",
        options: ["Custo das operações do data center", "Custo de licenciamento de aplicações", "Custo das campanhas de marketing", "Custo do hardware do servidor físico", "Custo da gestão de rede"],
        correctAnswer: ["a", "d"],
        explanation: "Ao migrar para a AWS Cloud, a empresa pode eliminar custos associados a operações de data center e hardware de servidor físico.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "5. Qual dos seguintes atua como um firewall no nível da instância para controlar o acesso de entrada e saída?",
        options: ["Lista de controle de acesso de rede", "Grupos de segurança", "AWS Trusted Advisor", "Gateways privados virtuais"],
        correctAnswer: "b",
        explanation: "Grupos de segurança atuam como firewalls no nível da instância, permitindo controlar o acesso de entrada e saída para as instâncias Amazon EC2.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "6. Uma Zona de Disponibilidade consiste em:",
        options: ["Um ou mais data centers em um único local", "Dois ou mais data centers em locais múltiplos", "Um ou mais hosts físicos em um único data center", "Dois ou mais hosts físicos em múltiplos data centers"],
        correctAnswer: "a",
        explanation: "Uma Zona de Disponibilidade na AWS consiste em um ou mais data centers isolados dentro de uma região, cada um com energia, refrigeração e segurança física independentes.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "7. Quais dos seguintes são princípios de design da nuvem AWS? (Selecione DOIS.)",
        options: ["Pagar pelos recursos de computação antecipadamente", "Tomar decisões baseadas em dados para determinar o design arquitetônico da nuvem", "Enfatizar processos manuais para permitir mudanças", "Testar sistemas em escala de produção", "Refinar procedimentos operacionais com pouca frequência"],
        correctAnswer: ["b", "d"],
        explanation: "Tomar decisões baseadas em dados e testar sistemas em escala de produção são princípios de design da nuvem AWS que ajudam a construir sistemas seguros, eficientes e operacionalmente sólidos.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "8. Qual ferramenta ou serviço AWS fornece recomendações para ajudar os usuários a obter instâncias Amazon EC2 dimensionadas corretamente com base nos dados de uso histórico da carga de trabalho?",
        options: [ "AWS Pricing Calculator", "AWS Compute Optimizer", "AWS App Runner", "AWS Systems Manager" ],
        correctAnswer: "b",
        explanation: "O AWS Compute Optimizer fornece recomendações para ajudar os usuários a obter instâncias Amazon EC2 dimensionadas corretamente com base nos dados de uso histórico da carga de trabalho.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "9. Quais tarefas são responsabilidade da AWS, de acordo com o modelo de responsabilidade compartilhada da AWS? (Selecione DUAS.)",
        options: [ "Patch de dispositivos de rede da AWS", "Definir regras de senha do usuário", "Fornecer segurança física para os recursos de computação", "Configurar grupos de segurança", "Patch do sistema operacional de uma instância Amazon EC2" ],
        correctAnswer: ["a", "c"],
        explanation: "Aplicar patches em dispositivos de rede da AWS e fornecer segurança física para os recursos de computação são tarefas que são responsabilidade da AWS.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "10. A equipe de TI de uma empresa está gerenciando clusters de servidores de banco de dados MySQL. A equipe tem que aplicar patches no banco de dados e tirar snapshots de backup dos dados nos clusters. A empresa deseja mover essa carga de trabalho para a AWS para que essas tarefas sejam concluídas automaticamente. O que a empresa deve fazer para atender a esses requisitos?",
        options: [ "Implantar clusters de servidores de banco de dados MySQL em instâncias Amazon EC2", "Usar Amazon RDS com um banco de dados MySQL", "Usar um template AWS CloudFormation para implantar servidores de banco de dados MySQL em instâncias Amazon EC2", "Migrar todos os dados do banco de dados MySQL para o Amazon S3" ],
        correctAnswer: "b",
        explanation: "Usar Amazon RDS com um banco de dados MySQL permite automatizar tarefas como aplicação de patches e backups.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "11. Uma empresa tem uma carga de trabalho que requer que dados sejam coletados, analisados e armazenados on-premises. A empresa deseja estender o uso dos serviços AWS para funcionar on-premises com acesso à rede da empresa e ao VPC da empresa. Qual serviço AWS atende a esse requisito?",
        options: [ "AWS Outposts", "AWS Storage Gateway", "AWS Direct Connect", "AWS Snowball" ],
        correctAnswer: "a",
        explanation: "O AWS Outposts permite executar serviços AWS on-premises, estendendo o AWS para ambientes físicos, mantendo uma experiência de nuvem consistente.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "12. Uma empresa está construindo uma arquitetura sem servidor que conecta dados de aplicativos de múltiplas fontes de dados. A empresa precisa de uma solução que não exija código adicional. Qual serviço AWS atende a esses requisitos?",
        options: [ "AWS Lambda", "Amazon Simple Queue Service (Amazon SQS)", "Amazon CloudWatch", "Amazon EventBridge" ],
        correctAnswer: "d",
        explanation: "Amazon EventBridge é uma solução sem servidor que facilita a conexão de dados de aplicativos de múltiplas fontes sem exigir código adicional.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "13. Uma empresa implanta sua aplicação em instâncias Amazon EC2. O aplicativo ocasionalmente experimenta aumentos súbitos na demanda. A empresa deseja garantir que seu aplicativo possa responder a mudanças na demanda com o menor custo possível. Qual serviço ou ferramenta AWS atenderá a esses requisitos?",
        options: [ "AWS Auto Scaling", "AWS Compute Optimizer", "AWS Cost Explorer", "AWS Well-Architected Framework" ],
        correctAnswer: "a",
        explanation: "O AWS Auto Scaling ajuda a garantir que a aplicação possa atender a aumentos súbitos na demanda de maneira custo-efetiva.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "14. Quais das seguintes são vantagens da nuvem AWS? (Selecione DUAS.)",
        options: [ "Trocar despesas variáveis por despesas de capital", "Grandes economias de escala", "Lançar globalmente em minutos", "Concentrar-se na gestão da infraestrutura de hardware", "Superprovisionar para garantir capacidade" ],
        correctAnswer: ["b", "c"],
        explanation: "A nuvem AWS proporciona grandes economias de escala e a capacidade de lançar recursos globalmente em minutos.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "15. Quais tarefas são responsabilidades do cliente, de acordo com o modelo de responsabilidade compartilhada da AWS? (Selecione DUAS.)",
        options: [ "Determinar dependências de aplicativos com sistemas operacionais", "Fornecer acesso de usuário com AWS Identity and Access Management (IAM)", "Garantir a segurança física do data center em uma Zona de Disponibilidade", "Aplicar patches no hipervisor", "Garantir a disponibilidade de rede em Zonas de Disponibilidade" ],
        correctAnswer: ["a", "b"],
        explanation: "É responsabilidade do cliente determinar dependências de aplicativos e fornecer acesso de usuário utilizando AWS IAM, conforme o modelo de responsabilidade compartilhada da AWS.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "16. Qual dos seguintes promove as melhores práticas arquitetônicas da AWS Cloud para projetar e operar sistemas confiáveis, seguros, eficientes e economicamente viáveis?",
        options: [ "AWS Serverless Application Model framework", "AWS Business Support", "Princípio do privilégio mínimo", "AWS Well-Architected Framework" ],
        correctAnswer: "d",
        explanation: "O AWS Well-Architected Framework promove as melhores práticas arquitetônicas da AWS Cloud para ajudar a projetar e operar sistemas que sejam confiáveis, seguros, eficientes e economicamente viáveis.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "17. Usar o Amazon Elastic Container Service (Amazon ECS) para quebrar uma arquitetura monolítica em microserviços é um exemplo de:",
        options: [ "Uma arquitetura fracamente acoplada", "Uma arquitetura fortemente acoplada", "Uma arquitetura sem estado", "Uma arquitetura com estado" ],
        correctAnswer: "a",
        explanation: "Usar o Amazon ECS para dividir uma arquitetura monolítica em microserviços é um exemplo de uma arquitetura fracamente acoplada, onde os componentes são independentes e comunicam-se entre si por meio de interfaces bem definidas.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "18. Uma empresa transfere sua infraestrutura de on-premises para a nuvem AWS. Agora, a empresa pode provisionar instâncias adicionais do Amazon EC2 sempre que necessário. Com essa capacidade, a empresa pode lançar novas campanhas de marketing em 3 dias em vez de 3 semanas. Qual benefício da nuvem AWS este cenário demonstra?",
        options: [ "Economia de custos", "Resiliência operacional melhorada", "Agilidade de negócios aumentada", "Segurança aprimorada" ],
        correctAnswer: "c",
        explanation: "Este cenário demonstra a agilidade de negócios aumentada como um benefício da nuvem AWS, permitindo que a empresa responda rapidamente às necessidades do mercado e lance campanhas de marketing significativamente mais rápido.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "19. Uma empresa está usando um serviço de terceiros para fazer backup de 10 TB de dados em uma biblioteca de fitas. O servidor de backup local está ficando sem espaço. A empresa quer usar os serviços da AWS para os backups sem alterar seus fluxos de trabalho de backup existentes. Qual serviço da AWS a empresa deve usar para atender a esses requisitos?",
        options: [ "Amazon Elastic Block Store (Amazon EBS)", "AWS Storage Gateway", "Amazon Elastic Container Service (Amazon ECS)", "AWS Lambda" ],
        correctAnswer: "b",
        explanation: "A empresa deve usar o AWS Storage Gateway, mais especificamente a opção Tape Gateway, para integrar seus fluxos de trabalho de backup existentes com a AWS sem a necessidade de alterações significativas, permitindo o backup para a nuvem de forma eficiente.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "20. Uma empresa precisa monitorar continuamente seu ambiente para analisar a atividade da rede e da conta e identificar ameaças de segurança potenciais. Qual serviço da AWS a empresa deve usar para atender a essas necessidades?",
        options: [ "AWS Artifact", "Amazon Macie", "AWS Identity and Access Management (IAM)", "Amazon GuardDuty" ],
        correctAnswer: "d",
        explanation: "Amazon GuardDuty é um serviço que oferece detecção de ameaças e monitoramento contínuo para o ambiente da AWS, analisando a atividade da rede e da conta para identificar comportamentos anormais ou não autorizados.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "21. Um engenheiro de nuvem deseja saber a porcentagem das unidades de computação alocadas que estão em uso para uma instância específica da Amazon EC2. Qual serviço da AWS pode fornecer essas informações?",
        options: [ "AWS CloudTrail", "AWS Config", "Amazon CloudWatch", "AWS Artifact" ],
        correctAnswer: "c",
        explanation: "Amazon CloudWatch pode fornecer métricas detalhadas sobre a utilização de instâncias da Amazon EC2, incluindo a porcentagem de unidades de computação alocadas em uso, permitindo aos usuários monitorar e otimizar o desempenho.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "22. Qual serviço ou recurso da AWS é utilizado para solucionar problemas de conectividade de rede entre instâncias da Amazon EC2?",
        options: [ "AWS Certificate Manager (ACM)", "Gateway de Internet", "VPC Flow Logs", "AWS CloudHSM" ],
        correctAnswer: "c",
        explanation: "VPC Flow Logs permite que os usuários capturem informações sobre o tráfego IP que flui para dentro e para fora das interfaces de rede em sua VPC, ajudando na solução de problemas de conectividade de rede entre instâncias da Amazon EC2.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "23. Qual serviço da AWS fornece armazenamento de objetos altamente durável?",
        options: [ "Amazon S3", "Amazon Elastic File System (Amazon EFS)", "Amazon Elastic Block Store (Amazon EBS)", "Amazon FSx" ],
        correctAnswer: "a",
        explanation: "Amazon S3 fornece armazenamento de objetos altamente durável, projetado para armazenar e recuperar qualquer quantidade de dados de qualquer lugar, oferecendo escalabilidade, segurança, durabilidade e alta disponibilidade.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "24. Qual serviço ou recurso da AWS dá aos usuários a capacidade de provisionar uma conexão de rede privada dedicada de sua rede interna para a AWS?",
        options: [ "AWS CloudHSM", "AWS Direct Connect", "AWS VPN", "Amazon Connect" ],
        correctAnswer: "b",
        explanation: "AWS Direct Connect permite aos usuários estabelecer uma conexão de rede privada dedicada de sua rede interna para a AWS, o que pode reduzir custos de rede, aumentar a largura de banda e fornecer uma conexão mais consistente do que conexões baseadas em internet.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "30. Uma empresa deseja que suas instâncias da Amazon EC2 operem em um ambiente altamente disponível, mesmo em caso de desastre natural em uma área geográfica específica. Qual solução atinge esse objetivo?",
        options: [ "Usar instâncias EC2 em uma única Zona de Disponibilidade", "Usar instâncias EC2 em múltiplas Regiões da AWS", "Usar instâncias EC2 em múltiplos locais de borda", "Usar Amazon CloudFront com as instâncias EC2 configuradas como origem" ],
        correctAnswer: "b",
        explanation: "Operar instâncias da Amazon EC2 em múltiplas Regiões da AWS pode garantir alta disponibilidade e continuidade dos serviços mesmo em caso de uma falha ou desastre natural em uma área geográfica específica.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "31. Qual serviço da AWS um engenheiro de nuvem deve usar para visualizar chamadas de API para serviços da AWS?",
        options: [ "Amazon CloudWatch", "AWS CloudTrail", "AWS Config", "AWS Artifact" ],
        correctAnswer: "b",
        explanation: "AWS CloudTrail é o serviço que permite aos usuários gravar, monitorar e reter eventos relacionados a chamadas de API na AWS, fornecendo visibilidade sobre a atividade do usuário e operações realizadas em sua conta da AWS.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "32. Uma empresa precisa configurar regras para identificar ameaças e proteger aplicativos de acessos maliciosos na rede. Qual serviço da AWS a empresa deve usar para atender a esses requisitos?",
        options: [ "AWS Identity and Access Management (IAM)", "Amazon QuickSight", "AWS WAF", "Amazon Detective" ],
        correctAnswer: "c",
        explanation: "AWS WAF é o serviço que permite aos usuários criar regras personalizadas para bloquear padrões de tráfego maliciosos e proteger seus aplicativos de ameaças comuns na web.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "33. Uma empresa deseja migrar seu data warehouse local para a AWS. As informações no data warehouse são usadas para alimentar painéis de análise. Qual serviço da AWS a empresa deve usar para o data warehouse?",
        options: [ "Amazon ElastiCache", "Amazon Aurora", "Amazon RDS", "Amazon Redshift" ],
        correctAnswer: "d",
        explanation: "Amazon Redshift é o serviço de data warehouse da AWS, projetado especificamente para análises de grandes volumes de dados e ideal para alimentar painéis de análise com grandes conjuntos de dados.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "34. Uma empresa deseja hospedar seus bancos de dados relacionais na AWS. Os bancos de dados têm esquemas predefinidos que a empresa precisa replicar na AWS. Quais serviços da AWS a empresa poderia usar para os bancos de dados? (Selecione DOIS.)",
        options: [ "Amazon Aurora", "Amazon RDS", "Amazon DocumentDB (com compatibilidade com MongoDB)", "Amazon Neptune", "Amazon DynamoDB" ],
        correctAnswer: ["a", "b"],
        explanation: "Amazon Aurora e Amazon RDS são serviços da AWS que oferecem soluções para hospedar bancos de dados relacionais com esquemas predefinidos, fornecendo a capacidade de replicar, escalar e gerenciar esses bancos de dados de forma eficiente.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "35. Uma empresa de varejo está construindo um novo aplicativo móvel. A empresa está avaliando se deve construir o aplicativo em um data center local ou na nuvem AWS. Qual serviço a empresa deve considerar?",
        options: [ "Amazon FSx para Windows File Server", "Amazon WorkSpaces virtual Windows desktop", "AWS Directory Service para Microsoft Active Directory", "Amazon RDS para Microsoft SQL Server" ],
        correctAnswer: "c",
        explanation: "AWS Directory Service para Microsoft Active Directory permite que a empresa utilize um serviço gerenciado para Active Directory na AWS, facilitando a integração e gerenciamento de usuários e recursos de segurança para o novo aplicativo móvel.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "36. Quais princípios de design apoiam o pilar de confiabilidade do AWS Well-Architected Framework? (Selecione DOIS.)",
        options: [ "Realizar operações como código", "Habilitar rastreabilidade", "Escalar automaticamente para atender à demanda", "Implantar recursos globalmente para melhorar o tempo de resposta", "Recuperar-se automaticamente de falhas" ],
        correctAnswer: ["c", "e"],
        explanation: "Os princípios de escalar automaticamente para atender à demanda e de recuperar-se automaticamente de falhas apoiam o pilar de confiabilidade do AWS Well-Architected Framework, garantindo que os sistemas possam lidar com alterações na demanda e se recuperar de interrupções.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "42. Qual é o método recomendado para proteger dados sensíveis em trânsito na AWS?",
        options: [ "Usar o AWS Shield", "Usar SSL/TLS", "Usar o AWS WAF", "Usar políticas de segurança IAM" ],
        correctAnswer: "b",
        explanation: "O método recomendado para proteger dados sensíveis em trânsito na AWS é o uso de SSL/TLS (Secure Socket Layer/Transport Layer Security), que criptografa os dados em trânsito e assegura uma comunicação segura.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "43. O que o Amazon RDS automatiza que beneficia os administradores de banco de dados?",
        options: [ "Escrita de consultas SQL", "Design de esquema de banco de dados", "Backup e recuperação de instâncias de banco de dados", "Geração de relatórios de negócios" ],
        correctAnswer: "c",
        explanation: "O Amazon RDS automatiza tarefas de administração de banco de dados, como backups, patching e recuperação, o que beneficia os administradores de banco de dados ao reduzir a carga de trabalho manual.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "44. Qual AWS service é melhor para distribuir o tráfego entre múltiplas instâncias da Amazon EC2?",
        options: [ "Amazon EC2 Auto Scaling", "AWS Direct Connect", "Amazon Route 53", "Elastic Load Balancer" ],
        correctAnswer: "d",
        explanation: "O Elastic Load Balancer (ELB) é o serviço AWS projetado para distribuir automaticamente o tráfego de entrada entre várias instâncias da Amazon EC2, garantindo a alta disponibilidade e escalabilidade da aplicação.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "45. Qual é a função do AWS CloudFormation?",
        options: [ "Monitorar o desempenho da aplicação", "Gerenciar a segurança da rede", "Provisionar e gerenciar recursos da AWS", "Automatizar o deploy de aplicativos" ],
        correctAnswer: "c",
        explanation: "O AWS CloudFormation permite aos usuários provisionar e gerenciar recursos da AWS, usando 'modelos' para criar e gerenciar uma coleção de recursos relacionados, automatizando sua infraestrutura como código.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "46. Como os custos são calculados no Amazon S3?",
        options: [ "Baseado no número de solicitações GET", "Baseado no número de objetos armazenados", "Baseado no tamanho total dos dados armazenados e transferência de dados", "Baseado na duração do armazenamento de dados" ],
        correctAnswer: "c",
        explanation: "Os custos no Amazon S3 são calculados com base no tamanho total dos dados armazenados e na transferência de dados, incluindo o armazenamento de objetos, solicitações e transferências de dados.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "47. Qual serviço AWS ajuda na detecção de falhas de segurança em aplicações?",
        options: [ "AWS Inspector", "AWS Shield", "Amazon GuardDuty", "AWS WAF" ],
        correctAnswer: "a",
        explanation: "AWS Inspector é um serviço de avaliação de segurança automático que ajuda a melhorar a segurança e a conformidade das aplicações, detectando falhas de segurança e vulnerabilidades.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "48. Qual característica descreve o Amazon DynamoDB?",
        options: [ "Banco de dados relacional", "Banco de dados de documentos", "Banco de dados NoSQL", "Data warehouse" ],
        correctAnswer: "c",
        explanation: "O Amazon DynamoDB é um banco de dados NoSQL rápido e flexível, projetado para aplicações de Internet em escala, proporcionando alta performance, escalabilidade e confiabilidade.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "49. O que o AWS Lambda permite aos desenvolvedores fazer?",
        options: [ "Gerenciar instâncias EC2", "Executar código em resposta a gatilhos", "Alocar automaticamente Elastic IP", "Monitorar aplicações em tempo real" ],
        correctAnswer: "b",
        explanation: "O AWS Lambda permite aos desenvolvedores executar código em resposta a gatilhos como mudanças em dados ou solicitações de usuário, sem provisionar ou gerenciar servidores.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "50. Qual é o propósito principal do Amazon S3?",
        options: [ "Executar funções sem servidor", "Armazenamento de objetos escalável", "Hospedar aplicações web", "Processamento de dados em grande escala" ],
        correctAnswer: "b",
        explanation: "O propósito principal do Amazon S3 é fornecer um armazenamento de objetos escalável, com durabilidade e disponibilidade de dados para uma ampla gama de casos de uso.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "51. O que é AWS Direct Connect?",
        options: [ "Um serviço para conectar redes on-premises à AWS", "Uma ferramenta para transferência de arquivos grandes", "Um serviço de mensageria instantânea", "Um sistema de gerenciamento de banco de dados" ],
        correctAnswer: "a",
        explanation: "O AWS Direct Connect é um serviço que fornece uma conexão de rede dedicada de sua infraestrutura on-premises para a AWS, reduzindo custos de rede, aumentando a largura de banda e proporcionando uma experiência de rede mais consistente.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "53. Como um usuário da AWS pode realizar avaliações de segurança em instâncias Amazon EC2, NAT gateways e Elastic Load Balancers de forma aprovada pela AWS?",
        options: [ "Inundar um alvo com solicitações", "Usar o Amazon Inspector", "Realizar testes de penetração", "Usar o AWS Service Health Dashboard" ],
        correctAnswer: "b",
        explanation: "O Amazon Inspector é um serviço de avaliação de segurança automatizado que ajuda a melhorar a segurança e a conformidade de aplicações implantadas na AWS. Após realizar uma avaliação, o Amazon Inspector produz uma lista detalhada de achados de segurança priorizados pelo nível de gravidade.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "54. Quais fatores afetam os custos na nuvem da AWS? (Selecione DOIS.)",
        options: [ "O número de funções AWS Lambda não utilizadas", "O número de buckets Amazon S3 configurados", "Transferências de dados de entrada sem aceleração", "Transferências de dados de saída sem aceleração", "Recursos de computação que estão atualmente em uso" ],
        correctAnswer: ["d", "e"],
        explanation: "Transferências de dados de saída sem aceleração e recursos de computação que estão atualmente em uso são fatores que afetam os custos na nuvem da AWS.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "55. Qual é um princípio de eficiência de custos relacionado à nuvem da AWS?",
        options: [ "Dimensionar corretamente os serviços com base nas necessidades de capacidade", "Usar o Painel de Cobrança para acessar informações sobre contas mensais", "Usar AWS Organizations para combinar as despesas de várias contas em uma única fatura", "Marcar todos os recursos da AWS" ],
        correctAnswer: "a",
        explanation: "Um dos princípios de eficiência de custos relacionados à nuvem da AWS é dimensionar corretamente os serviços com base nas necessidades de capacidade. Isso significa escolher o tipo e tamanho mais apropriados de recursos da AWS para atender às necessidades de desempenho e escalabilidade das aplicações, evitando superdimensionamento ou subdimensionamento.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "56. Uma empresa está configurando seu ambiente de nuvem da AWS. Os administradores da empresa precisam agrupar usuários e aplicar permissões ao grupo. Qual serviço ou recurso da AWS a empresa pode usar para atender a esses requisitos?",
        options: [ "AWS Organizations", "Grupos de recursos", "Marcação de recursos", "AWS Identity and Access Management (IAM)" ],
        correctAnswer: "d",
        explanation: "O serviço ou recurso da AWS que a empresa pode usar para agrupar usuários e aplicar permissões ao grupo é o AWS Identity and Access Management (IAM). O IAM permite criar e gerenciar usuários e grupos e atribuir políticas que definem as permissões para os usuários nos grupos.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "57. Uma empresa quer garantir que duas instâncias Amazon EC2 estejam em centros de dados separados com latência mínima de comunicação entre os centros. Como a empresa pode atender a esse requisito?",
        options: [ "Colocar as instâncias EC2 em duas regiões AWS separadas conectadas com uma conexão de emparelhamento VPC", "Colocar as instâncias EC2 em duas zonas de disponibilidade separadas dentro da mesma região AWS", "Colocar uma instância EC2 no local e a outra em uma região AWS. Em seguida, conectá-las usando uma conexão de VPN da AWS", "Colocar ambas as instâncias EC2 em um grupo de colocação para largura de banda dedicada" ],
        correctAnswer: "b",
        explanation: "Colocar as instâncias EC2 em duas zonas de disponibilidade separadas dentro da mesma região AWS é a melhor maneira de atender ao requisito. Zonas de disponibilidade são locais isolados dentro de uma região AWS que possuem energia independente, refrigeração e segurança física, e estão conectadas entre si com redes de alta largura de banda e baixa latência.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "58. Um engenheiro de segurança deseja uma solução da AWS de locatário único para criar, controlar e gerenciar suas próprias chaves criptográficas para atender aos requisitos regulatórios de segurança de dados. Qual serviço da AWS o engenheiro deve usar?",
        options: [ "AWS Key Management Service (AWS KMS)", "AWS Certificate Manager (ACM)", "AWS CloudHSM", "AWS Systems Manager" ],
        correctAnswer: "c",
        explanation: "O serviço da AWS que o engenheiro deve usar é o AWS CloudHSM. O AWS CloudHSM oferece módulos de segurança de hardware (HSMs) dedicados que permitem aos clientes criar, controlar e gerenciar suas próprias chaves criptográficas na nuvem da AWS.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "59. Uma empresa está projetando uma solução de gerenciamento de acesso e identidade para uma aplicação. A empresa quer que os usuários possam usar suas contas de mídia social, email ou compras online para acessar a aplicação. Qual serviço da AWS oferece essa funcionalidade?",
        options: [ "AWS IAM Identity Center (AWS Single Sign-On)", "AWS Config", "Amazon Cognito", "AWS Identity and Access Management (IAM)" ],
        correctAnswer: "c",
        explanation: "A resposta correta é C porque o Amazon Cognito fornece federação de identidade e autenticação de usuário para aplicações web e móveis. O Amazon Cognito permite que os usuários façam login com suas contas de mídia social, email ou compras online.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "60. Qual é o benefício de migrar para a nuvem AWS em termos de melhoria do tempo de colocação no mercado?",
        options: [ "Velocidade de implantação reduzida", "Segurança de aplicativos aumentada", "Aumento da agilidade empresarial", "Capacidades de backup aumentadas" ],
        correctAnswer: "c",
        explanation: "A agilidade empresarial aumentada é um benefício de migrar para a nuvem AWS em termos de melhoria do tempo de colocação no mercado.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "61. Qual benefício está incluído no plano de Suporte Empresarial da AWS?",
        options: [ "Suporte da Rede de Parceiros AWS (APN) sem custo", "Suporte designado de um gerente de conta técnica da AWS (TAM)", "Suporte no local de engenheiros da AWS", "Compliance gerenciado pela AWS como código com AWS Config" ],
        correctAnswer: "b",
        explanation: "O plano de Suporte Empresarial da AWS é o nível mais alto de suporte que oferece aos clientes um serviço semelhante a um concierge, onde o foco principal é ajudá-los a alcançar seus resultados e encontrar sucesso na nuvem.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "62. Uma empresa deseja acompanhar os custos de serviço da sua conta AWS. A empresa também deseja receber notificações quando os custos previstos alcançarem um nível específico. Qual serviço ou ferramenta da AWS oferece essa funcionalidade?",
        options: [ "AWS Budgets", "AWS Cost Explorer", "Planos de Economia", "AWS Billing Conductor" ],
        correctAnswer: "a",
        explanation: "O AWS Budgets permite definir orçamentos personalizados que alertam você quando seus custos ou uso excedem (ou estão previstos para exceder) a quantia orçada.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "63. Qual pilar do AWS Well-Architected Framework foca no retorno sobre o investimento de migrar para a nuvem AWS?",
        options: [ "Sustentabilidade", "Otimização de custos", "Excelência operacional", "Confiabilidade" ],
        correctAnswer: "b",
        explanation: "A otimização de custos é o pilar do AWS Well-Architected Framework que foca no retorno sobre o investimento de migrar para a nuvem AWS.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "64. Qual pilar do AWS Well-Architected Framework foca na capacidade de executar workloads de forma eficaz, obter insights sobre operações e melhorar continuamente os processos e procedimentos de suporte?",
        options: [ "Otimização de custos", "Confiabilidade", "Excelência operacional", "Eficiência de desempenho" ],
        correctAnswer: "c",
        explanation: "O pilar de excelência operacional do AWS Well-Architected Framework foca na capacidade de executar workloads de forma eficaz, obter insights sobre operações e melhorar continuamente os processos e procedimentos de suporte.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "65. Qual das seguintes é uma característica do usuário raiz da conta AWS?",
        options: [ "O usuário raiz é o único usuário que pode ser configurado com autenticação de dois fatores (MFA).", "O usuário raiz é o único usuário que pode acessar o Console de Gerenciamento da AWS.", "O usuário raiz é a primeira identidade de login disponível quando uma conta AWS é criada.", "O usuário raiz tem uma senha que não pode ser alterada." ],
        correctAnswer: "c",
        explanation: "O usuário raiz da conta AWS é a primeira identidade de login disponível quando uma conta AWS é criada. Ele tem acesso completo a todos os serviços e recursos da conta.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "66. Quais opções a AWS disponibiliza para clientes que desejam aprender sobre segurança na nuvem em um ambiente conduzido por instrutor? (Selecione DUAS.)",
        options: [ "AWS Trusted Advisor", "AWS Online Tech Talks", "Blog da AWS", "Fóruns da AWS", "Treinamento em Sala de Aula da AWS" ],
        correctAnswer: ["b", "e"],
        explanation: "As opções corretas são B e E porque os AWS Online Tech Talks e o Treinamento em Sala de Aula da AWS são opções disponibilizadas pela AWS para clientes que desejam aprender sobre segurança na nuvem em um ambiente conduzido por instrutor.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "67. Qual serviço da AWS utiliza uma combinação de publishers e assinantes?",
        options: [ "AWS Lambda", "Amazon Simple Notification Service (Amazon SNS)", "Amazon CloudWatch", "AWS CloudFormation" ],
        correctAnswer: "b",
        explanation: "O Amazon Simple Notification Service (Amazon SNS) é um serviço que oferece mensagens pub/sub totalmente gerenciadas. A mensageria pub/sub é um padrão que utiliza uma combinação de publicadores e assinantes.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "68. Quais das seguintes são vantagens que uma empresa recebe ao mover uma carga de trabalho de produção local para a AWS? (Selecione DUAS.)",
        options: [ "A AWS treina a equipe da empresa no uso de todos os serviços AWS.", "A AWS gerencia toda a segurança na nuvem.", "A AWS oferece suporte gratuito de gerentes de contas técnicas (TAMs).", "A AWS oferece alta disponibilidade.", "A AWS fornece economias de escala." ],
        correctAnswer: ["d", "e"],
        explanation: "As respostas corretas são D e E porque a AWS oferece alta disponibilidade e a AWS fornece economias de escala, que são vantagens que uma empresa recebe ao mover uma carga de trabalho de produção local para a AWS.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "69. Qual dos seguintes representa um conceito de nuvem que essa arquitetura representa ao implantar um aplicativo em várias regiões da AWS e configurar a falha automática entre essas regiões?",
        options: [ "Segurança", "Confiabilidade", "Escalabilidade", "Otimização de custos" ],
        correctAnswer: "b",
        explanation: "A confiabilidade é o conceito de nuvem que esta arquitetura representa. Confiabilidade é a capacidade de um sistema de se recuperar de interrupções da infraestrutura ou serviço.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "70. Qual dos seguintes é um benefício de desacoplar uma arquitetura de nuvem AWS?",
        options: [ "Latência reduzida", "Capacidade de atualizar componentes independentemente", "Custos diminuídos", "Menos componentes para gerenciar" ],
        correctAnswer: "b",
        explanation: "Um benefício de desacoplar uma arquitetura de nuvem AWS é a capacidade de atualizar componentes independentemente. O desacoplamento é uma forma de projetar sistemas para reduzir interdependências.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "71. Uma empresa está lançando um novo aplicativo na nuvem AWS. O aplicativo será executado em uma instância da Amazon EC2. Mais instâncias EC2 serão necessárias quando a carga de trabalho aumentar. Qual serviço ou ferramenta AWS a empresa pode usar para lançar o número de instâncias EC2 necessárias para lidar com a carga de trabalho?",
        options: [ "Balanceamento de Carga Elástico", "Auto Scaling da Amazon EC2", "AWS App2Container (A2C)", "AWS Systems Manager" ],
        correctAnswer: "b",
        explanation: "O Auto Scaling da Amazon EC2 é o serviço ou ferramenta AWS que pode ajudar a empresa a lançar o número de instâncias EC2 necessárias para lidar com a carga de trabalho.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "72. Quais dos seguintes serviços ou recursos da AWS permitem a notação de bloco CIDR ao fornecer um intervalo de endereços IP? (Selecione DUAS.)",
        options: [ "Security groups", "Amazon Machine Image (AMI)", "Network access control list (network ACL)", "AWS Budgets", "Amazon Elastic Block Store (Amazon EBS)" ],
        correctAnswer: ["a", "c"],
        explanation: "Os grupos de segurança e as listas de controle de acesso à rede (Network ACLs) são serviços ou recursos da AWS que permitem a notação de bloco CIDR ao fornecer um intervalo de endereços IP.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "73. Qual dos seguintes serviços AWS fornece a capacidade de hospedar um banco de dados NoSQL na Nuvem AWS?",
        options: [ "Amazon Aurora", "Amazon DynamoDB", "Amazon RDS", "Amazon Redshift" ],
        correctAnswer: "b",
        explanation: "O Amazon DynamoDB é um serviço de banco de dados NoSQL totalmente gerenciado que oferece desempenho rápido e previsível com escalabilidade perfeita.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "74. Qual serviço da AWS um usuário pode usar para identificar qualquer grupo de segurança que esteja permitindo tráfego SSH de entrada irrestrito?",
        options: [ "Amazon Cognito", "AWS Shield", "Amazon Macie", "AWS Trusted Advisor" ],
        correctAnswer: "d",
        explanation: "O AWS Trusted Advisor é um serviço da AWS que pode ser usado para realizar a tarefa de identificar qualquer grupo de segurança que permita tráfego SSH de entrada irrestrito.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "75. Uma empresa deseja usar a AWS Cloud para gerenciar o acesso e as permissões para seus aplicativos de software como serviço (SaaS) de terceiros. A empresa deseja usar um portal onde os usuários finais possam acessar contas e aplicativos AWS atribuídos na nuvem.",
        options: [ "Amazon Cognito", "AWS IAM Identity Center (AWS Single Sign-On)", "AWS Identity and Access Management (IAM)", "AWS Directory Service para Microsoft Active Directory" ],
        correctAnswer: "b",
        explanation: "O AWS IAM Identity Center (AWS Single Sign-On) é o serviço da AWS que a empresa deve usar para atender aos requisitos de gerenciamento de acesso e permissões para seus aplicativos SaaS de terceiros.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "76. Qual serviço AWS é um serviço web DNS altamente disponível e escalável?",
        options: [ "Amazon VPC", "Amazon CloudFront", "Amazon Route 53", "Amazon Connect" ],
        correctAnswer: "c",
        explanation: "O Amazon Route 53 é um serviço web DNS altamente disponível e escalável.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "77. Qual é a quantidade total de armazenamento oferecida pelo Amazon S3?",
        options: [ "100MB", "5 GB", "5 TB", "Ilimitado" ],
        correctAnswer: "d",
        explanation: "O Amazon S3 oferece armazenamento ilimitado para qualquer quantidade de dados.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "78. Uma grande empresa tem uma carga de trabalho que exige que o hardware permaneça local. A empresa deseja usar os mesmos serviços de plano de controle e gerenciamento que atualmente usa na AWS.",
        options: [ "AWS Device Farm", "AWS Fargate", "AWS Outposts", "AWS Ground Station" ],
        correctAnswer: "c",
        explanation: "O AWS Outposts é um serviço da AWS que permite que a empresa atenda aos requisitos. O AWS Outposts é um serviço totalmente gerenciado que estende a infraestrutura, os serviços, as APIs e as ferramentas da AWS para praticamente qualquer data center, espaço de co-localização ou instalação local.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "79. Quais são as responsabilidades de uma empresa que está usando o AWS Lambda? (Selecione DUAS.)",
        options: [ "Segurança dentro do código", "Seleção de recursos de CPU", "Aplicação de patches no sistema operacional", "Escrita e atualização do código", "Segurança da infraestrutura subjacente" ],
        correctAnswer: ["a", "d"],
        explanation: "As responsabilidades de uma empresa que está usando o AWS Lambda são a segurança dentro do código e a escrita e atualização do código. O cliente é responsável pela segurança do código em si.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "80. Quais das seguintes são responsabilidades do cliente de acordo com o modelo de responsabilidade compartilhada da AWS? (Selecione DUAS.)",
        options: [ "Segurança física das instalações da AWS", "Configuração de grupos de segurança", "Criptografia de dados do cliente na AWS", "Gerenciamento da infraestrutura do AWS Lambda", "Gerenciamento da largura de banda de rede de cada região da AWS" ],
        correctAnswer: ["b", "c"],
        explanation: "O cliente é responsável pela segurança na nuvem, que inclui a configuração de grupos de segurança e a criptografia de dados do cliente na AWS.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "81. Qual serviço da AWS um profissional de nuvem deve usar para receber orientação em tempo real para o provisionamento de recursos, com base nas melhores práticas da AWS relacionadas à segurança, otimização de custos e limites de serviço?",
        options: [ "AWS Trusted Advisor", "AWS Config", "AWS Security Hub", "AWS Systems Manager" ],
        correctAnswer: "a",
        explanation: "O AWS Trusted Advisor é o serviço da AWS que fornece orientação em tempo real para o provisionamento de recursos, com base nas melhores práticas da AWS.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "82. Uma empresa está executando aplicativos em instâncias do Amazon EC2 na mesma conta AWS para vários projetos diferentes. A empresa deseja rastrear os custos de infraestrutura para cada um dos projetos separadamente. A empresa deve realizar esse rastreamento com o menor impacto possível na infraestrutura existente e sem custos adicionais.",
        options: [ "Use um tipo diferente de instância EC2 para cada projeto.", "Publique métricas personalizadas do Amazon CloudWatch específicas do projeto para cada aplicativo.", "Implante instâncias EC2 para cada projeto em uma conta AWS separada.", "Use tags de alocação de custos com valores específicos para cada projeto." ],
        correctAnswer: "d",
        explanation: "As tags de alocação de custos são uma maneira de rastrear os custos de infraestrutura para cada um dos projetos separadamente, sem custos adicionais.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "83. Qual serviço ou recurso da AWS captura informações sobre o tráfego de rede de entrada e saída de uma instância do Amazon EC2?",
        options: [ "VPC Reachability Analyzer", "Amazon Athena", "VPC Flow Logs", "AWS X-Ray" ],
        correctAnswer: "c",
        explanation: "Os VPC Flow Logs são um serviço ou recurso da AWS que captura informações sobre o tráfego de rede de entrada e saída de uma instância do Amazon EC2.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "88. Uma empresa está migrando um aplicativo que inclui um banco de dados Oracle para a AWS. A empresa não pode reescrever o aplicativo.",
        options: [ "Amazon Athena", "Amazon DynamoDB", "Amazon RDS", "Amazon DocumentDB (with MongoDB compatibility)" ],
        correctAnswer: "c",
        explanation: "O Amazon Relational Database Service (Amazon RDS) é um serviço que fornece mecanismos de banco de dados relacional totalmente gerenciados. O Amazon RDS suporta vários mecanismos de banco de dados, incluindo Oracle.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "89. Qual recurso ou recurso da AWS é um modelo de instância do Amazon EC2 implantável que é pré-empacotado com requisitos de software e segurança?",
        options: [ "Volume do Amazon Elastic Block Store (Amazon EBS)", "Modelo do AWS CloudFormation", "Snapshot do Amazon Elastic Block Store (Amazon EBS)", "Amazon Machine Image (AMI)" ],
        correctAnswer: "d",
        explanation: "Uma Amazon Machine Image (AMI) é um modelo de instância do Amazon EC2 implantável que é pré-empacotado com requisitos de software e segurança.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "90. Qual serviço ou ferramenta da AWS pode ser usado para consolidar pagamentos de uma empresa com várias contas da AWS?",
        options: [ "AWS Cost and Usage Report", "AWS Organizations", "Cost Explorer", "AWS Budgets" ],
        correctAnswer: "b",
        explanation: "O AWS Organizations é um serviço de gerenciamento de contas que permite consolidar várias contas da AWS em uma organização que você cria e gerencia centralmente, incluindo faturamento consolidado.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "91. Quais serviços e recursos da AWS são fornecidos a todos os clientes sem nenhum custo? (Selecione DOIS.)",
        options: [ "Amazon Aurora", "VPC", "Amazon SageMaker", "AWS Identity and Access Management (IAM)", "Amazon Polly" ],
        correctAnswer: ["b", "d"],
        explanation: "VPC e AWS Identity and Access Management (IAM) são fornecidos sem custo adicional. Você paga pelos recursos que você executa *dentro* da VPC, mas a VPC em si é gratuita.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "92. Qual das opções a seguir descreve uma região da AWS?",
        options: [ "Um local específico dentro de uma área geográfica que fornece alta disponibilidade", "Um conjunto de data centers que abrangem vários países", "Uma visão global do ambiente de computação em nuvem de um usuário", "Uma coleção de bancos de dados que podem ser acessados apenas de uma área geográfica específica" ],
        correctAnswer: "a",
        explanation: "Uma região da AWS é um local específico dentro de uma área geográfica que fornece alta disponibilidade. Uma região da AWS consiste em duas ou mais zonas de disponibilidade.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "93. Qual pilar da Estrutura Well-Architected da AWS inclui um princípio de design sobre medir a eficiência geral das cargas de trabalho em termos de valor de negócio?",
        options: [ "Excelência operacional", "Segurança", "Confiabilidade", "Otimização de custos" ],
        correctAnswer: "a",
        explanation: "O pilar de excelência operacional da Estrutura Well-Architected da AWS inclui um princípio de design sobre medir a eficiência geral das cargas de trabalho em termos de valor de negócio.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "94. Uma empresa vem armazenando relatórios mensais em um bucket do Amazon S3. A empresa exporta os dados do relatório para arquivos de valores separados por vírgula (.csv). Um desenvolvedor deseja escrever uma consulta simples que possa ler todos esses arquivos e gerar um relatório de resumo.",
        options: [ "Amazon S3 Select", "Amazon Athena", "Amazon Redshift", "Amazon EC2" ],
        correctAnswer: "b",
        explanation: "O Amazon Athena é um serviço de consulta interativa que permite aos usuários analisar dados no Amazon S3 usando SQL padrão. É ideal para consultas ocasionais em arquivos como .csv.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "95. Ao projetar cargas de trabalho da AWS para estarem operacionais mesmo quando há falhas de componentes, qual é uma prática recomendada da AWS?",
        options: [ "Realizar testes de recuperação de desastres trimestrais.", "Colocar o componente principal na região us-east-1.", "Projetar para failover automático para recursos saudáveis.", "Projetar cargas de trabalho para se ajustarem a uma única instância do Amazon EC2." ],
        correctAnswer: "c",
        explanation: "Projetar para failover automático para recursos saudáveis é uma prática recomendada da AWS ao projetar cargas de trabalho da AWS para estarem operacionais mesmo quando há falhas de componentes.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "96. Uma empresa deseja proteger suas informações, sistemas e ativos da Nuvem AWS enquanto realiza tarefas de avaliação e mitigação de riscos.",
        options: [ "Confiabilidade", "Segurança", "Excelência operacional", "Eficiência de desempenho" ],
        correctAnswer: "b",
        explanation: "O pilar de Segurança foca na proteção de informações, sistemas e ativos através de avaliações de risco e estratégias de mitigação.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "97. Uma empresa tem um aplicativo que usa serviços da AWS. Durante eventos de escalonamento, a empresa deseja manter o uso do aplicativo dentro das cotas de serviço da AWS. Quais serviços deverão ser utilizados? (Selecione DUAS.)",
        options: [ "Console do Service Quotas", "AWS Trusted Advisor", "AWS Systems Manager", "AWS Shield", "AWS Cost Explorer" ],
        correctAnswer: ["a", "b"],
        explanation: "O console do Service Quotas permite visualizar e gerenciar suas cotas. O AWS Trusted Advisor também monitora os limites de serviço (quotas) e alerta quando você está se aproximando deles.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "98. Qual serviço AWS é um banco de dados de chave-valor que fornece latência de sub-milissegundos em grande escala?",
        options: [ "Amazon DynamoDB", "Amazon Aurora", "Amazon DocumentDB (with MongoDB compatibility)", "Amazon Neptune" ],
        correctAnswer: "a",
        explanation: "O Amazon DynamoDB é um banco de dados de chave-valor (e documento) NoSQL que fornece latência de sub-milissegundos em qualquer escala.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "99. Qual recurso da Nuvem AWS oferece aos usuários a capacidade de pagar com base nas necessidades atuais, em vez de necessidades previstas?",
        options: [ "AWS Budgets", "Preços pagos conforme o uso", "Descontos por volume", "Savings Plans" ],
        correctAnswer: "b",
        explanation: "O preço pago conforme o uso (pay-as-you-go) é o recurso que permite pagar com base no uso atual (necessidades atuais) em vez de adivinhar a capacidade (necessidades previstas).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "100. Qual serviço ou ferramenta da AWS ajuda a gerenciar centralmente o faturamento e permitir o acesso controlado aos recursos em contas da AWS?",
        options: [ "AWS Identity and Access Management (IAM)", "AWS Organizations", "AWS Cost Explorer", "AWS Budgets" ],
        correctAnswer: "b",
        explanation: "O AWS Organizations é o serviço que permite gerenciar centralmente o faturamento (faturamento consolidado) e o acesso (via SCPs) em várias contas.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "101. Quais dos seguintes são componentes de uma conexão AWS Site-to-Site VPN? (Selecione DOIS.)",
        options: [ "AWS Storage Gateway", "Gateway privado virtual", "Gateway NAT", "Gateway do cliente", "Internet Gateway" ],
        correctAnswer: ["b", "d"],
        explanation: "Uma conexão VPN Site-to-Site conecta um Gateway Privado Virtual (VGW) no lado da AWS a um Gateway do Cliente (CGW) no lado on-premises.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "102. Qual tarefa é responsabilidade de um cliente, de acordo com o modelo de responsabilidade compartilhada da AWS?",
        options: [ "Gerenciamento dos sistemas operacionais convidados", "Manutenção da configuração de dispositivos de infraestrutura", "Gerenciamento dos sistemas operacionais host e da virtualização", "Manutenção do software que alimenta as Zonas de Disponibilidade" ],
        correctAnswer: "a",
        explanation: "O cliente é responsável pela segurança 'na nuvem', o que inclui o gerenciamento do sistema operacional convidado (patches, configuração).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "103. Uma empresa precisa migrar todas as suas equipes de desenvolvimento para um ambiente de desenvolvimento integrado (IDE) baseado em nuvem.",
        options: [ "AWS CodeBuild", "AWS Cloud9", "AWS OpsWorks", "AWS Cloud Development Kit (AWS CDK)" ],
        correctAnswer: "b",
        explanation: "O AWS Cloud9 é um IDE baseado em nuvem que permite aos usuários escrever, executar e depurar código a partir de um navegador da web.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "104. Qual dos seguintes é um princípio de design recomendado da Estrutura Well-Architected da AWS?",
        options: [ "Reduzir o tempo de inatividade fazendo alterações na infraestrutura com pouca frequência e em grandes incrementos.", "Investir tempo para configurar a infraestrutura manualmente.", "Aprender a melhorar a partir de falhas operacionais.", "Usar design de aplicativo monolítico para centralização." ],
        correctAnswer: "c",
        explanation: "Aprender a melhorar a partir de falhas operacionais é um princípio de design do pilar de excelência operacional.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "105. Qual serviço de banco de dados da AWS fornece armazenamento de dados na memória?",
        options: [ "Amazon DynamoDB", "Amazon ElastiCache", "Amazon RDS", "Amazon Timestream" ],
        correctAnswer: "b",
        explanation: "O Amazon ElastiCache é um serviço de cache na memória (compatível com Redis e Memcached).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "106. Qual serviço da AWS deve ser usado para armazenar credenciais de banco de dados com o máximo de segurança?",
        options: [ "AWS Identity and Access Management (IAM)", "AWS Secrets Manager", "Amazon S3", "AWS Key Management Service (AWS KMS)" ],
        correctAnswer: "b",
        explanation: "O AWS Secrets Manager é projetado especificamente para armazenar, criptografar, girar e recuperar segredos, como credenciais de banco de dados.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "107. Uma empresa tem um site de compras online e deseja armazenar os dados de cartão de crédito dos clientes. A empresa deve atender aos padrões da Indústria de Cartões de Pagamento (PCI).",
        options: [ "Amazon Cloud Directory", "AWS Artifact", "AWS Trusted Advisor", "Amazon Inspector" ],
        correctAnswer: "b",
        explanation: "O AWS Artifact é onde você pode encontrar e baixar os relatórios de conformidade da AWS, como o relatório PCI DSS, para provar a conformidade da AWS." ,
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "108. Uma empresa deseja gerenciar centralmente políticas de segurança e serviços de faturamento em um ambiente multicontas da AWS. Qual serviço da AWS a empresa deve usar para atender a esses requisitos?",
        options: [ "AWS Identity and Access Management (IAM)", "AWS Organizations", "AWS Resource Access Manager (AWS RAM)", "AWS Config" ],
        correctAnswer: "b",
        explanation: "O AWS Organizations ajuda a gerenciar e governar centralmente seu ambiente, incluindo faturamento consolidado e políticas de segurança (SCPs).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "109. Uma empresa está hospedando um aplicativo web em um contêiner Docker no Amazon EC2. A AWS é responsável por quais das seguintes tarefas?",
        options: [ "Escalar o aplicativo web e serviços desenvolvidos com Docker", "Provisionar ou agendar contêineres para executar em clusters e manter sua disponibilidade", "Executar manutenção de hardware nas instalações da AWS que executam a Nuvem AWS", "Gerenciar o sistema operacional convidado, incluindo atualizações e patches de segurança" ],
        correctAnswer: "c",
        explanation: "De acordo com o modelo de responsabilidade compartilhada, a AWS é responsável pela 'segurança DA nuvem', o que inclui a manutenção do hardware físico em seus data centers.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "110. Quando um usuário deseja utilizar suas próprias licenças de software por soquete, núcleo ou máquina virtual para um servidor Microsoft Windows em execução na AWS, qual tipo de instância do Amazon EC2 é necessário?",
        options: [ "Instâncias Spot", "Instâncias Dedicadas", "Hosts Dedicados", "Instâncias Reservadas" ],
        correctAnswer: "c",
        explanation: "Os Hosts Dedicados (Dedicated Hosts) são servidores físicos dedicados a um único cliente, permitindo o uso de licenças de software vinculadas ao servidor (BYOL - Bring Your Own License).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "111. Qual serviço ou recurso da AWS oferece proteção contra ataques HTTP para usuários que executam aplicações web voltadas para o público?",
        options: [ "Grupos de segurança", "ACLs de rede", "AWS Shield Standard", "AWS WAF" ],
        correctAnswer: "d",
        explanation: "O AWS WAF (Web Application Firewall) é um firewall de aplicação web que protege contra exploits HTTP comuns, como injeção de SQL e cross-site scripting.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "112. Uma empresa deseja implantar e gerenciar um aplicativo baseado em Docker na AWS.",
        options: [ "Um orquestrador Docker de código aberto em instâncias do Amazon EC2", "AWS AppSync", "Amazon Elastic Container Registry (Amazon ECR)", "Amazon Elastic Container Service (Amazon ECS)" ],
        correctAnswer: "d",
        explanation: "O Amazon ECS é um serviço de orquestração de contêineres totalmente gerenciado que facilita a execução, o dimensionamento e a proteção de aplicativos de contêineres Docker na AWS.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "113. Um engenheiro de nuvem precisa baixar documentos de segurança e conformidade da AWS para uma auditoria futura.",
        options: [ "AWS Trusted Advisor", "AWS Artifact", "AWS Well-Architected Tool", "AWS Systems Manager" ],
        correctAnswer: "b",
        explanation: "O AWS Artifact é um portal de autoatendimento que permite aos usuários acessar e baixar relatórios de conformidade e acordos da AWS (ex: relatórios SOC, PCI).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "114. O aplicativo de uma empresa armazena dados em um bucket do Amazon S3. A empresa tem uma função do AWS Lambda que processa dados no bucket S3. A empresa precisa invocar a função uma vez por dia em um horário específico.",
        options: [ "AWS Managed Services (AMS)", "AWS CodeStar", "Amazon EventBridge", "AWS Step Functions" ],
        correctAnswer: "c",
        explanation: "O Amazon EventBridge (anteriormente CloudWatch Events) permite criar regras agendadas (ex: 'uma vez por dia') para acionar destinos como funções Lambda.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "115. Uma empresa deseja implementar uma camada de segurança em sua VPC especificamente no nível da sub-rede, que atue como um firewall para controlar o tráfego de entrada e saída. Qual opção se encaixa melhor nesse cenário?",
        options: [ "Tabelas de roteamento", "Listas de controle de acesso de rede (ACLs de rede)", "Grupos de segurança", "Amazon GuardDuty"],
        correctAnswer: "b",
        explanation: "As listas de controle de acesso de rede (Network ACLs) são firewalls stateless que operam no nível da sub-rede, controlando o tráfego de entrada e saída.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "116. Uma empresa está migrando um servidor de banco de dados relacional para a nuvem da AWS e deseja minimizar a sobrecarga administrativa das tarefas de manutenção do banco de dados.",
        options: [ "Amazon DynamoDB", "Amazon EC2", "Amazon Redshift", "Amazon RDS" ],
        correctAnswer: "d",
        explanation: "O Amazon RDS (Relational Database Service) é um serviço de banco de dados relacional totalmente gerenciado que lida com tarefas como provisionamento, aplicação de patches e backup.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "117. Um profissional de nuvem está analisando o desempenho e o uso de instâncias do Amazon EC2 para fornecer recomendações de possíveis economias de custos.",
        options: [ "Dimensionamento automático", "Dimensionamento correto", "Balanceamento de carga", "Alta disponibilidade" ],
        correctAnswer: "b",
        explanation: "O dimensionamento correto (Right Sizing) é o processo de selecionar o tipo e tamanho de instância mais apropriado (e econômico) com base nos requisitos de desempenho.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "118. Uma empresa migrou recentemente suas cargas de trabalho para a AWS e deseja avaliar se as instâncias do Amazon EC2 recém-importadas estão corretamente dimensionadas. Qual(ais) serviço(s) pode(m) ajudar?",
        options: [ "AWS Auto Scaling", "AWS Control Tower", "AWS Trusted Advisor", "AWS Compute Optimizer", "Amazon Forecast" ],
        correctAnswer: ["c", "d"],
        explanation: "O AWS Trusted Advisor (verificação de instâncias subutilizadas) e o AWS Compute Optimizer (que usa ML para analisar métricas) podem recomendar o dimensionamento correto para instâncias EC2.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "119. Qual plano de suporte da AWS atribui um agente de concierge da AWS à conta de uma empresa?",
        options: [ "AWS Basic Support", "AWS Developer Support", "AWS Business Support", "AWS Enterprise Support" ],
        correctAnswer: "d",
        explanation: "O AWS Enterprise Support é o único plano que oferece um agente de concierge (para questões de faturamento e conta) e um Gerente de Conta Técnico (TAM).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "120. Qual é uma vantagem da computação em nuvem da AWS que minimiza os custos variáveis?",
        options: [ "Alta disponibilidade", "Economias de escala", "Alcance global", "Agilidade" ],
        correctAnswer: "b",
        explanation: "Economias de escala (devido ao uso agregado de milhões de clientes) permitem que a AWS reduza seus custos e, por sua vez, ofereça preços pague-pelo-uso mais baixos (custos variáveis menores) aos clientes.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "121. Qual das opções a seguir é uma proposta de valor da AWS que descreve a capacidade de um usuário de escalar a infraestrutura com base na demanda?",
        options: [ "Velocidade de inovação", "Elasticidade de recursos", "Arquitetura desacoplada", "Implantação global" ],
        correctAnswer: "b",
        explanation: "Elasticidade é a capacidade de adquirir e liberar recursos (escalar para cima ou para baixo) rapidamente conforme a demanda muda.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "122. Qual dos seguintes está disponível para uma empresa que possui um plano de suporte AWS Business Support?",
        options: [ "Concierge de suporte da AWS", "Equipe de resposta a DDoS (DRT) da AWS", "Gerente técnico de conta (TAM) da AWS", "API do AWS Health" ],
        correctAnswer: "d",
        explanation: "Acesso à API do AWS Health está disponível para os planos Business e Enterprise. Concierge e TAM são apenas Enterprise. DRT é Shield Advanced.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "123. Uma empresa possui um aplicativo com requisitos robustos de hardware. O aplicativo deve ser acessado por estudantes que estão usando laptops leves e de baixo custo.",
        options: [ "Amazon AppStream 2.0", "AWS AppSync", "Amazon WorkLink", "AWS Elastic Beanstalk" ],
        correctAnswer: "a",
        explanation: "O Amazon AppStream 2.0 é um serviço de streaming de aplicativos que executa aplicativos robustos em hardware da AWS e transmite a interface visual para qualquer dispositivo (como laptops leves) através de um navegador.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "124. O que é uma Zona de Disponibilidade?",
        options: [ "Um local onde os usuários podem implantar serviços selecionados da AWS onde atualmente não existe uma região da AWS", "Um ou mais data centers distintos com energia, rede e conectividade redundantes", "Um ou mais clusters de servidores onde novas cargas de trabalho podem ser implantadas", "Uma rede de entrega de conteúdo (CDN) rápida" ],
        correctAnswer: "b",
        explanation: "Uma Zona de Disponibilidade (AZ) é composta por um ou mais data centers discretos, com energia, rede e conectividade redundantes, dentro de uma Região da AWS.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "125. Quais dos seguintes são princípios de design para confiabilidade na nuvem da AWS? (Selecione DOIS)",
        options: [ "Construir arquiteturas com recursos fortemente acoplados.", "Usar o AWS Trusted Advisor para atender às melhores práticas de segurança.", "Usar automação para se recuperar imediatamente de falhas.", "Dimensionar corretamente as instâncias do Amazon EC2 para garantir o desempenho ideal.", "Simular falhas para testar processos de recuperação." ],
        correctAnswer: ["c", "e"],
        explanation: "Princípios do pilar de Confiabilidade incluem 'Recuperar-se automaticamente de falhas' e 'Testar procedimentos de recuperação' (simular falhas).",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "126. Quem é responsável pelo descomissionamento de dispositivos de armazenamento subjacentes ao fim de vida útil usados para hospedar dados na AWS?",
        options: [ "Cliente", "AWS", "Criador da conta", "Equipe de auditoria" ],
        correctAnswer: "b",
        explanation: "A AWS é responsável pelo descomissionamento de dispositivos de armazenamento subjacentes ao fim de vida útil, usando métodos detalhados no DoD 5220.22-M ou NIST 800-88.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "127. Qual serviço da AWS exige que o cliente atualize o sistema operacional convidado?",
        options: [ "AWS Lambda", "Amazon OpenSearch Service", "Amazon EC2", "Amazon ElastiCache" ],
        correctAnswer: "c",
        explanation: "Em serviços IaaS (Infraestrutura como Serviço) como o Amazon EC2, o cliente é responsável por aplicar patches e atualizar o sistema operacional convidado (Guest OS).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "128. Qual perspectiva inclui capacidades fundamentais do AWS Cloud Adoption Framework?",
        options: [ "Sustentabilidade", "Operações", "Eficiência de Desempenho", "Confiabilidade" ],
        correctAnswer: "b",
        explanation: "As seis perspectivas (capacidades fundamentais) do AWS CAF são: Negócios (Business), Pessoas (People), Governança (Governance), Plataforma (Platform), Segurança (Security) e Operações (Operations)." ,
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "129. Qual princípio de design da nuvem da AWS é seguido ao usar o AWS CloudTrail?",
        options: [ "Recuperar automaticamente", "Realizar operações como código", "Medir eficiência", "Garantir rastreabilidade" ],
        correctAnswer: "d",
        explanation: "Usar o AWS CloudTrail (que registra todas as chamadas de API) alinha-se com o princípio de design de garantir rastreabilidade (traceability).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "130. Qual serviço da AWS oferece uma CDN global para entrega segura de conteúdo com alta velocidade e baixa latência?",
        options: [ "Amazon EC2", "Amazon CloudFront", "Amazon CloudWatch", "AWS CloudFormation" ],
        correctAnswer: "b",
        explanation: "Amazon CloudFront é o serviço de Rede de Entrega de Conteúdo (CDN) global da AWS.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "131. Para uma carga de trabalho de produção estável de um ano, qual opção de compra de instância da AWS é a mais econômica?",
        options: [ "Hosts Dedicados", "Instâncias Reservadas", "Instâncias Sob Demanda", "Instâncias Spot" ],
        correctAnswer: "b",
        explanation: "Instâncias Reservadas (RIs) oferecem descontos significativos (comparado ao Sob Demanda) para um compromisso de 1 ou 3 anos, ideal para cargas estáveis.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "132. Para acessar um relatório sobre o impacto ambiental do uso da AWS, qual serviço ou recurso uma empresa deve usar?",
        options: [ "AWS Organizations", "Política de IAM", "Console de Faturamento da AWS", "Amazon SNS" ],
        correctAnswer: "c",
        explanation: "O console de Faturamento e Gerenciamento de Custos da AWS inclui a 'Ferramenta de Pegada de Carbono do Cliente' (Customer Carbon Footprint Tool).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "133. Quais opções são perspectivas que incluem capacidades fundamentais do AWS Cloud Adoption Framework (AWS CAF)? (Selecione DUAS.)",
        options: [ "Sustentabilidade", "Segurança", "Operações", "Eficiência de Desempenho", "Confiabilidade" ],
        correctAnswer: ["b", "c"], // Resposta baseada nas 6 perspectivas (Segurança e Operações)
        explanation: "As seis perspectivas (capacidades fundamentais) do AWS CAF são: Negócios (Business), Pessoas (People), Governança (Governance), Plataforma (Platform), Segurança (Security) e Operações (Operations).",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "134. Para otimizar custos de computação de longo prazo de funções AWS Lambda e instâncias Amazon EC2, qual opção de compra da AWS deve ser escolhida?",
        options: [ "Hosts Dedicados", "Planos de Economia de Computação", "Instâncias Reservadas", "Instâncias Spot" ],
        correctAnswer: "b",
        explanation: "Planos de Economia de Computação (Compute Savings Plans) são flexíveis e se aplicam automaticamente a instâncias EC2 (qualquer família, região, SO) e também a cargas de trabalho Fargate e Lambda.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "135. Para um armazenamento de dados em memória compatível com a nuvem, qual serviço da AWS deve ser usado?",
        options: [ "Amazon DynamoDB", "Amazon ElastiCache", "Amazon EBS", "Amazon Redshift" ],
        correctAnswer: "b",
        explanation: "Amazon ElastiCache oferece soluções de cache em memória (Redis e Memcached) totalmente gerenciadas.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "136. Qual serviço ou ferramenta da AWS oferece acesso sob demanda a relatórios de segurança e conformidade da AWS?",
        options: [ "AWS Artifact", "AWS Trusted Advisor", "Amazon Inspector", "Console de Faturamento da AWS" ],
        correctAnswer: "a",
        explanation: "AWS Artifact oferece acesso sob demanda a relatórios de segurança e conformidade da AWS (como SOC, PCI) e acordos.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "137. Qual plano de suporte da AWS inclui serviço de concierge, um gerente de conta técnica (TAM) designado e suporte técnico 24/7?",
        options: [ "Suporte Básico da AWS", "Suporte Empresarial da AWS", "Suporte Business da AWS", "Suporte Desenvolvedor da AWS" ],
        correctAnswer: "b",
        explanation: "O Suporte Empresarial (Enterprise) da AWS oferece serviço de concierge e um TAM designado.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "138. Para entregar arquivos estáticos globalmente de forma segura, qual solução da AWS deve ser usada?",
        options: [ "Amazon Kinesis Data Streams", "Amazon CloudFront com Amazon S3", "Instâncias Amazon EC2 com um Balanceador de Carga de Aplicativo", "Amazon EFS" ],
        correctAnswer: "b",
        explanation: "A arquitetura padrão para entrega de conteúdo estático global é usar o Amazon S3 para armazenamento e o Amazon CloudFront (CDN) para cache e entrega de borda.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "139. Qual princípio de design está incluído no pilar de excelência operacional do AWS Well-Architected Framework?",
        options: [ "Criar documentação anotada", "Antecipar falhas", "Garantir eficiência de desempenho", "Otimizar custos" ],
        correctAnswer: "a",
        explanation: "Realizar operações como código e criar documentação anotada são princípios de design da Excelência Operacional. 'Antecipar falhas' é da Confiabilidade.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "140. Para migrar o Microsoft SQL Server de on-premises para a nuvem da AWS com redução de sobrecarga de gerenciamento, qual serviço da AWS deve ser usado?",
        options: [ "Amazon Elastic Container Service", "Amazon SageMaker", "Amazon RDS", "Amazon Athena" ],
        correctAnswer: "c",
        explanation: "Amazon RDS (Relational Database Service) suporta o Microsoft SQL Server como um serviço gerenciado, reduzindo a sobrecarga de patches, backups, etc.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "141. No modelo de responsabilidade compartilhada da AWS, o que 'segurança da nuvem' se refere?",
        options: [ "Disponibilidade dos serviços AWS", "Segurança da infraestrutura da nuvem", "Políticas de senha para usuários IAM", "Segurança dos ambientes do cliente" ],
        correctAnswer: "b",
        explanation: "'Segurança DA nuvem' (Security OF the cloud) é responsabilidade da AWS e refere-se à segurança da infraestrutura física e do software que executa os serviços.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "142. Para um aplicativo de compras que requer um serviço de banco de dados gerenciado para armazenamento de dados, qual serviço da AWS deve ser usado?",
        options: [ "Amazon RDS", "Amazon Redshift", "Amazon ElastiCache", "Amazon Neptune" ],
        correctAnswer: "a",
        explanation: "Amazon RDS é o serviço de banco de dados relacional (SQL) gerenciado padrão, ideal para um aplicativo de compras (OLTP).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "143. Qual serviço ou ferramenta da AWS ajuda empresas a medir o impacto ambiental de seu uso da AWS?",
        options: [ "Ferramenta de pegada de carbono do cliente da AWS", "AWS Compute Optimizer", "Pilar de Sustentabilidade", "OS-Climate" ],
        correctAnswer: "a",
        explanation: "A 'Ferramenta de pegada de carbono do cliente da AWS' (Customer Carbon Footprint Tool), disponível no console de Faturamento, fornece insights sobre o impacto ambiental.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "144. Para implantar aplicações de monitoramento próximas a máquinas de fábrica com a menor latência, qual solução da AWS deve ser usada?",
        options: [ "AWS Outposts", "Amazon EC2", "AWS App Runner", "AWS Batch" ],
        correctAnswer: "a",
        explanation: "AWS Outposts estende a infraestrutura da AWS para o local (on-premises), permitindo o processamento local de baixa latência (próximo às máquinas de fábrica).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "145. Para melhorar o impacto da sustentabilidade, quais práticas recomendadas uma empresa deve implementar? (Selecione DUAS.)",
        options: [ "Escalar infraestrutura com carga de usuários", "Maximizar distância entre cargas de trabalho e locais dos usuários", "Eliminar ativos não utilizados", "Escalar recursos com capacidade excedente", "Escalar infraestrutura com base no número de usuários" ],
        correctAnswer: ["a", "c"],
        explanation: "Escalar com a carga (evitando superprovisionamento) e eliminar ativos não utilizados (desligar instâncias ociosas) são práticas chave de sustentabilidade (e otimização de custos).",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "146. No modelo de responsabilidade compartilhada da AWS, quais tarefas são de responsabilidade da AWS? (Selecione DUAS.)",
        options: [ "Configurar IAM", "Configurar grupos de segurança de instâncias EC2", "Proteger o acesso às instalações da AWS", "Aplicar correções em aplicações de instâncias EC2", "Manutenção de infraestrutura" ],
        correctAnswer: ["c", "e"],
        explanation: "A AWS é responsável pela 'segurança DA nuvem', o que inclui proteger fisicamente os data centers (instalações) e manter a infraestrutura de hardware/rede.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "147. Em quais categorias o AWS Trusted Advisor fornece ações recomendadas? (Selecione DUAS.)",
        options: [ "Patches de sistema operacional", "Otimização de custos", "Tarefas repetitivas", "Quotas de serviço", "Registros de atividade da conta" ],
        correctAnswer: ["b", "d"],
        explanation: "O AWS Trusted Advisor fornece recomendações em 5 categorias: Otimização de Custos, Desempenho, Segurança, Tolerância a Falhas e Quotas de Serviço (Service Limits).",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "148. Qual serviço da AWS é sempre gratuito para os usuários?",
        options: [ "Amazon S3", "Amazon Aurora", "Amazon EC2", "AWS Identity and Access Management (IAM)" ],
        correctAnswer: "d",
        explanation: "O AWS Identity and Access Management (IAM) é um serviço fundamental oferecido sem custo adicional. (Outros como VPC e CloudFormation também são gratuitos, mas você paga pelos recursos que eles criam).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "149. Uma empresa deseja melhorar o desempenho global de seu serviço de comércio eletrônico na web. O que a empresa deve fazer para atender a esse requisito?",
        options: ["Mudar a classe de armazenamento do S3 para S3 Intelligent-Tiering.", "Implementar uma distribuição do Amazon CloudFront para armazenar em cache o conteúdo do servidor web.", "Usar o Amazon API Gateway para o serviço da web.", "Migrar os servidores de comércio eletrônico do website para o Amazon EC2 com rede aprimorada."],
        correctAnswer: "b",
        explanation: "O Amazon CloudFront (CDN) é o serviço projetado para melhorar o desempenho global e reduzir a latência, armazenando conteúdo em cache em locais de borda próximos aos usuários.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "150. Quais serviços ou ferramentas da AWS são projetados para proteger uma carga de trabalho de injeções SQL, scripts entre sites e ataques DDoS? (Selecione DOIS.)",
        options: [ "Ponto de término da VPC", "AWS Shield Standard", "AWS Config", "AWS WAF" ],
        correctAnswer: ["b", "d"],
        explanation: "O AWS WAF protege contra exploits web (injeção SQL, XSS) na camada 7. O AWS Shield (Standard e Advanced) protege contra ataques DDoS nas camadas 3 e 4.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "151. Uma empresa está construindo um aplicativo que receberá milhões de consultas de banco de dados por segundo. Qual serviço da AWS atenderá a essa necessidade?",
        options: [ "Amazon DynamoDB", "AWS Cloud9", "Amazon ElastiCache para Memcached", "Amazon Neptune" ],
        correctAnswer: "a",
        explanation: "O Amazon DynamoDB é um banco de dados NoSQL totalmente gerenciado, projetado para escalabilidade massiva e desempenho de sub-milissegundos, capaz de lidar com milhões de solicitações por segundo.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "152. Uma empresa está usando o Amazon RDS e deseja aumentar a resiliência de sua aplicação crítica de negócios. Como a empresa pode aumentar a resiliência dessa aplicação?",
        options: [ "Implementar uma cópia da aplicação em outra conta da AWS.", "Usar múltiplos VPCs para a aplicação.", "Usar múltiplas sub-redes para a aplicação.", "Usar múltiplas Zonas de Disponibilidade." ],
        correctAnswer: "d",
        explanation: "Usar múltiplas Zonas de Disponibilidade (Multi-AZ) para o Amazon RDS é a principal forma de aumentar a resiliência e a alta disponibilidade, permitindo failover automático.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "153. Um desenvolvedor precisa manter uma infraestrutura de ambiente de desenvolvimento e um ambiente de produção de forma repetível. Qual serviço da AWS o desenvolvedor deve usar para atender a esses requisitos?",
        options: [ "AWS Ground Station", "AWS Shield", "AWS IoT Device Defender", "AWS CloudFormation" ],
        correctAnswer: "d",
        explanation: "O AWS CloudFormation (Infraestrutura como Código) permite definir e provisionar infraestrutura de forma consistente e repetível usando modelos (templates).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "154. Quais ações são exemplos do esforço de uma empresa para redimensionar seus recursos da AWS para controlar os custos na nuvem? (Selecione DUAS.)",
        options: [ "Mudar de Amazon RDS para Amazon DynamoDB.", "Selecionar tipos de instâncias Amazon EC2 baseadas em padrões de utilização anteriores.", "Usar políticas de ciclo de vida do Amazon S3 para mover objetos pouco acessados para camadas de armazenamento de menor custo.", "Usar implantações Multi-AZ para Amazon RDS.", "Substituir instâncias Amazon EC2 existentes pelo AWS Elastic Beanstalk." ],
        correctAnswer: ["b", "c"],
        explanation: "Selecionar tipos de instância com base na utilização (dimensionamento correto) e mover dados para classes de armazenamento mais baratas (S3 Lifecycle) são ações diretas de otimização de custos.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "155. Uma empresa suspeita que seus recursos da AWS estão sendo usados para atividades ilegais. Qual grupo ou equipe da AWS a empresa deve notificar?",
        options: [ "Equipe de Abuso da AWS", "Equipe de Suporte da AWS", "Gerentes de conta técnica da AWS", "Equipe de Serviços Profissionais da AWS" ],
        correctAnswer: "a",
        explanation: "A Equipe de Abuso da AWS (AWS Abuse Team) é o canal correto para relatar suspeitas de atividades ilegais ou maliciosas originadas de recursos da AWS.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "156. Uma empresa possui um bucket do Amazon S3 contendo imagens de faturas financeiras digitalizadas. A empresa está construindo um aplicativo baseado em IA na AWS para identificar e ler os valores totais de saldo nas faturas. Qual serviço da AWS atenderá a esses requisitos?",
        options: [ "Amazon Forecast", "Amazon Textract", "Amazon Rekognition", "Amazon Lex" ],
        correctAnswer: "b",
        explanation: "O Amazon Textract é um serviço de OCR (Reconhecimento Óptico de Caracteres) que extrai texto, caligrafia e dados de documentos digitalizados, sendo ideal para processar faturas.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "157. Qual benefício da nuvem da AWS ajuda as empresas a alcançar custos de uso mais baixos devido ao uso agregado de todos os usuários da AWS?",
        options: [ "Não é necessário adivinhar a capacidade", "Capacidade de se globalizar em minutos", "Economias de escala", "Aumento da velocidade e agilidade" ],
        correctAnswer: "c",
        explanation: "Economias de escala (Economies of scale) é o benefício que permite à AWS obter preços mais baixos de hardware e repassar essa economia aos clientes.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "158. (QUESTÃO BONUS SAA-03) Uma empresa está hospedando uma aplicação web... com duas instâncias EC2 em AZs diferentes, cada uma com seu próprio volume EBS. Os usuários relatam que veem subconjuntos diferentes de documentos. Como corrigir?",
        options: [ "Copiar os dados para que ambos os volumes EBS contenham todos os documentos", "Configurar o Application Load Balancer para direcionar um usuário para o servidor com os documentos", "Copiar os dados de ambos os volumes EBS para o Amazon EFS. Modificar a aplicação para salvar novos documentos no Amazon EFS", "Configurar o Application Load Balancer para enviar a solicitação para ambos os servidores. Retornar cada documento do servidor correto" ],
        correctAnswer: "c",
        explanation: "Volumes EBS são armazenamento em bloco e não podem ser compartilhados entre instâncias. Amazon EFS é um sistema de arquivos compartilhado (NFS) que pode ser montado e acessado por múltiplas instâncias EC2 simultaneamente, resolvendo o problema de dados inconsistentes.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "159. Uma empresa está executando cargas de trabalho para múltiplos departamentos dentro de uma única VPC. A empresa precisa ser capaz de faturar cada departamento pelo seu uso de recursos. Qual ação a empresa deve tomar?",
        options: [ "Adicionar uma tag de departamento a cada recurso e configurar tags de alocação de custo.", "Mover cada recurso do departamento para sua própria VPC.", "Mover cada recurso do departamento para sua própria conta AWS.", "Usar AWS Organizations para obter um relatório de faturamento para cada departamento." ],
        correctAnswer: "a",
        explanation: "Adicionar uma tag (ex: 'Departamento: Vendas') a cada recurso e ativar essa tag como uma 'tag de alocação de custo' (Cost Allocation Tag) é a maneira padrão de rastrear custos por departamento ou projeto.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "160. Uma empresa precisa de um repositório que armazene código-fonte. A empresa precisa de uma maneira de atualizar o software em execução quando o código muda. Qual combinação de serviços AWS atende a esses requisitos? (Selecione DOIS.)",
        options: [ "AWS CodeCommit", "AWS CodeDeploy", "Amazon DynamoDB", "Amazon S3", "Amazon Elastic Container Service (Amazon ECS)" ],
        correctAnswer: ["a", "b"],
        explanation: "O AWS CodeCommit é um serviço de repositório Git (para armazenar código-fonte). O AWS CodeDeploy é um serviço que automatiza implantações de software (atualiza o software) em instâncias.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "161. Uma empresa tem uma carga de trabalho de aplicativo que é projetada para ser sem estado e pode suportar interrupções ocasionais. O aplicativo realiza computações massivamente paralelas. Qual modelo de precificação de instâncias Amazon EC2 a empresa deve escolher para reduzir custos?",
        options: [ "Instâncias Sob Demanda", "Instâncias Spot", "Instâncias Reservadas", "Instâncias Dedicadas" ],
        correctAnswer: "b",
        explanation: "Instâncias Spot oferecem os maiores descontos (até 90%) e são ideais para cargas de trabalho tolerantes a falhas e interrupções, como computação paralela sem estado.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "162. Uma empresa de manufatura tem um aplicativo crítico que funciona em um local remoto com uma conexão de internet lenta. A empresa quer migrar a carga de trabalho para a AWS. O aplicativo é sensível à latência e interrupções na conectividade. Qual serviço ou recurso da AWS a empresa deve usar para atender a esses requisitos?",
        options: [ "Zonas de Disponibilidade", "AWS Local Zones", "AWS Wavelength", "AWS Outposts" ],
        correctAnswer: "d",
        explanation: "AWS Outposts é um serviço que estende a infraestrutura da AWS para o local (on-premises), permitindo que aplicativos sensíveis à latência sejam executados localmente, próximos aos dados ou máquinas.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "163. Qual serviço da AWS é projetado para ajudar os usuários a orquestrar um processo de fluxo de trabalho para um conjunto de funções AWS Lambda?",
        options: [ "Amazon DynamoDB", "AWS CodePipeline", "AWS Batch", "AWS Step Functions" ],
        correctAnswer: "d",
        explanation: "AWS Step Functions é um serviço de orquestração visual que permite coordenar múltiplos serviços da AWS, incluindo funções Lambda, em fluxos de trabalho complexos.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "165. Uma empresa fornece um aplicativo como serviço (SaaS). A empresa tem um novo cliente que está baseado em um país diferente. Os dados do novo cliente precisam ser hospedados naquele país. Qual serviço ou componente de infraestrutura da AWS a empresa deve usar para atender a este requisito?",
        options: [ "AWS Shield", "Amazon S3 Object Lock", "Regiões da AWS", "Grupos de colocação" ],
        correctAnswer: "c",
        explanation: "Regiões da AWS são áreas geográficas distintas. Para atender a requisitos de soberania de dados (hospedar dados em um país específico), a empresa deve implantar o aplicativo naquela Região da AWS.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "166. Uma empresa precisa hospedar um servidor web nas instâncias Amazon EC2 por pelo menos 1 ano. O servidor web não pode tolerar interrupções. Qual opção de compra de instância EC2 atenderá a esses requisitos da forma mais econômica?",
        options: [ "Instâncias sob Demanda", "Instâncias Reservadas com Pagamento Parcial Adiantado", "Instâncias Spot", "Instâncias Reservadas sem Pagamento Adiantado" ],
        correctAnswer: "b", // Assumindo que Pagamento Parcial oferece mais desconto que Sem Pagamento.
        explanation: "Instâncias Reservadas (RIs) são a opção mais econômica para cargas de trabalho previsíveis de 1 ano que não podem ser interrompidas (descartando Spot). RIs com pagamento adiantado (total ou parcial) oferecem descontos maiores do que RIs sem pagamento adiantado.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "167. Qual grupo compartilha responsabilidade com a AWS pela segurança e conformidade de contas e recursos da AWS?",
        options: [ "Fornecedores terceirizados", "Clientes", "Parceiros revendedores", "Provedores de internet" ],
        correctAnswer: "b",
        explanation: "No modelo de responsabilidade compartilhada da AWS, os Clientes são responsáveis pela segurança 'na nuvem' (seus dados, configurações, IAM), compartilhando a responsabilidade geral com a AWS.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "168. Uma empresa configurou uma VPC em sua conta AWS e criou uma sub-rede na VPC. A empresa quer tornar a sub-rede pública. Quais recursos da AWS a empresa deve usar para atender a esse requisito? (Selecione DUAS.)",
        options: [ "Gateway de internet da Amazon VPC", "Gateway NAT da Amazon VPC", "Tabelas de roteamento da Amazon VPC", "ACLs de rede da Amazon VPC", "Grupos de segurança da Amazon EC2" ],
        correctAnswer: ["a", "c"],
        explanation: "Para uma sub-rede ser pública, ela precisa de duas coisas: 1) Um Gateway de Internet (IGW) anexado à VPC. 2) Uma rota na Tabela de Roteamento (Route Table) da sub-rede que direcione o tráfego (0.0.0.0/0) para o IGW.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "169. Qual ferramenta ou serviço da AWS uma empresa deve usar para prever gastos com a AWS?",
        options: [ "Amazon DevPay", "AWS Organizations", "AWS Trusted Advisor", "Cost Explorer" ],
        correctAnswer: "d",
        explanation: "O Cost Explorer é uma ferramenta que permite aos usuários analisar e prever gastos com a AWS, ajudando a planejar orçamentos futuros.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "170. Qual dos seguintes é responsabilidade do cliente, de acordo com o modelo de responsabilidade compartilhada da AWS?",
        options: [ "Gerenciamento de identidade e acesso", "Inicialização de disco rígido", "Proteção do hardware do data center", "Segurança das Zonas de Disponibilidade" ],
        correctAnswer: "a",
        explanation: "No modelo de responsabilidade compartilhada da AWS, o gerenciamento de identidade e acesso (IAM) é uma responsabilidade fundamental do cliente.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "171. Quais capacidades estão na perspectiva de plataforma do AWS Cloud Adoption Framework (AWS CAF)? (Selecione DUAS.)",
        options: [ "Gerenciamento de desempenho e capacidade", "Engenharia de dados", "Integração contínua e entrega contínua (CI/CD)", "Proteção de infraestrutura", "Gerenciamento de mudanças e liberação" ],
        correctAnswer: ["b", "c"],
        explanation: "Estas são duas das sete capacidades que estão na perspectiva de plataforma do AWS Cloud Adoption Framework (AWS CAF).",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "172. Uma empresa quer consultar seus logs de servidores para obter insights sobre as experiências de seus clientes. Qual serviço da AWS armazenará esses dados de forma MAIS econômica?",
        options: [ "Amazon Aurora", "Amazon Elastic File System (Amazon EFS)", "Amazon Elastic Block Store (Amazon EBS)", "Amazon S3" ],
        correctAnswer: "d",
        explanation: "O Amazon S3 é o serviço mais econômico para armazenar grandes volumes de dados como logs. Serviços como o Athena podem então consultá-los diretamente.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "173. Uma empresa quer gerar uma lista de usuários do IAM. A empresa também quer visualizar o status de várias credenciais associadas aos usuários, como senha, chaves de acesso e dispositivos de autenticação multifator (MFA). Qual serviço ou recurso da AWS atenderá a esses requisitos?",
        options: [ "Relatório de credenciais do IAM", "AWS IAM Identity Center (AWS Single Sign-On)", "AWS Identity and Access Management Access Analyzer", "Relatório de Custo e Uso da AWS" ],
        correctAnswer: "a",
        explanation: "Um relatório de credenciais do IAM (IAM credential report) é um recurso que lista todos os usuários e o status de suas credenciais (senha, chaves de acesso, MFA).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "174. Qual serviço da AWS fornece um único local para rastrear o progresso das migrações de aplicativos?",
        options: [ "AWS Application Discovery Service", "AWS Application Migration Service", "AWS Service Catalog", "AWS Migration Hub" ],
        correctAnswer: "d",
        explanation: "O AWS Migration Hub é um serviço que fornece um único local para rastrear o progresso das migrações de aplicativos em várias soluções da AWS e de parceiros.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "175. Uma empresa executa um banco de dados MySQL em seu data center local. A empresa quer executar uma cópia desse banco de dados na nuvem da AWS. Qual serviço da AWS suportaria essa carga de trabalho?",
        options: [ "Amazon RDS", "Amazon Neptune", "Amazon ElastiCache para Redis", "Amazon Quantum Ledger Database (Amazon QLDB)" ],
        correctAnswer: "a",
        explanation: "O Amazon Relational Database Service (Amazon RDS) é um serviço web que facilita a configuração, operação e escalabilidade de um banco de dados relacional (como MySQL) na nuvem.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "176. Uma empresa precisa implementar o gerenciamento de identidades para uma frota de aplicativos móveis executados na nuvem da AWS. Qual serviço da AWS atenderá a esse requisito?",
        options: [ "Amazon Cognito", "AWS Security Hub", "AWS Shield", "AWS WAF" ],
        correctAnswer: "a",
        explanation: "O Amazon Cognito é um serviço que fornece gerenciamento de identidades (incluindo login social) para aplicativos móveis e web.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "177. Uma empresa precisa de um serviço de gerenciamento de vulnerabilidades automatizado que verifique continuamente as cargas de trabalho da AWS em busca de vulnerabilidades de software. Qual serviço da AWS atenderá a esses requisitos?",
        options: [ "Amazon GuardDuty", "Amazon Inspector", "AWS Security Hub", "AWS Shield" ],
        correctAnswer: "b",
        explanation: "O Amazon Inspector é um serviço automatizado de gerenciamento de vulnerabilidades que verifica continuamente as cargas de trabalho (como EC2 e contêineres) em busca de vulnerabilidades.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "178. Quais tarefas são responsabilidades do cliente, de acordo com o modelo de responsabilidade compartilhada da AWS? (Selecione DUAS.)",
        options: [ "Configurar o firewall do grupo de segurança fornecido pela AWS.", "Classificar os ativos da empresa na nuvem da AWS.", "Determinar quais Zonas de Disponibilidade usar para os buckets do Amazon S3.", "Aplicar patches ou atualizar o Amazon DynamoDB.", "Selecionar instâncias do Amazon EC2 para executar o AWS Lambda." ],
        correctAnswer: ["a", "b"],
        explanation: "De acordo com o modelo de responsabilidade compartilhada, o cliente é responsável pela segurança 'na nuvem', o que inclui configurar seus firewalls (grupos de segurança) e classificar seus próprios dados.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "179. Uma empresa quer monitorar o desempenho de sua carga de trabalho. A empresa quer garantir que os serviços em nuvem sejam entregues em um nível que atenda às suas necessidades de negócios. Qual perspectiva do AWS Cloud Adoption Framework (AWS CAF) atenderá a esses requisitos?",
        options: [ "Negócios", "Governança", "Plataforma", "Operações" ],
        correctAnswer: "d",
        explanation: "A perspectiva de Operações do AWS CAF ajuda você a monitorar e gerenciar suas cargas de trabalho em nuvem para garantir que elas sejam entregues em um nível que atenda às suas necessidades de negócios.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "180. Uma empresa precisa de um serviço gerenciado de aprendizado de máquina (ML) que possa recomendar produtos com base nos comportamentos anteriores de um cliente. Qual serviço da AWS atende a esse requisito?",
        options: [ "Amazon Personalize", "Amazon SageMaker", "Amazon Pinpoint", "Amazon Comprehend" ],
        correctAnswer: "a",
        explanation: "O Amazon Personalize é um serviço totalmente gerenciado de ML para criar recomendações personalizadas para clientes.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "181. Qual é o propósito de ter um gateway da Internet dentro de uma VPC?",
        options: [ "Criar uma conexão VPN com a VPC", "Permitir a comunicação entre a VPC e a Internet", "Impor restrições de largura de banda no tráfego da Internet", "Balancear a carga do tráfego da Internet entre instâncias do Amazon EC2" ],
        correctAnswer: "b",
        explanation: "Um gateway da Internet (Internet Gateway - IGW) é um componente da VPC que permite a comunicação entre instâncias na VPC e a Internet.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "182. Uma empresa está construindo um aplicativo móvel para fornecer recomendações de compras aos seus clientes. A empresa quer usar um banco de dados de grafos como parte do mecanismo de recomendação de compras. Qual serviço de banco de dados da AWS a empresa deve escolher?",
        options: [ "Amazon DynamoDB", "Amazon Aurora", "Amazon Neptune", "Amazon DocumentDB (com compatibilidade com MongoDB)" ],
        correctAnswer: "c",
        explanation: "O Amazon Neptune é um serviço de banco de dados de grafos totalmente gerenciado, ideal para casos de uso como mecanismos de recomendação e redes sociais.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "183. Uma empresa tem equipes com diferentes funções e responsabilidades de trabalho. Os funcionários da empresa mudam frequentemente de equipe. A empresa precisa gerenciar as permissões dos funcionários para que sejam apropriadas para as responsabilidades do trabalho. Qual recurso do IAM a empresa deve usar para atender a esse requisito com a MENOR sobrecarga operacional?",
        options: [ "Grupos de usuários do IAM", "Funções do IAM", "Perfis de instância do IAM", "Políticas do IAM para usuários individuais" ],
        correctAnswer: "b", // Embora Grupos seja comum, Funções (Roles) são melhores para permissões temporárias ou baseadas em tarefas/responsabilidades. Dado o contexto, Roles (Funções) é uma resposta forte, mas Grupos também é plausível. Vamos verificar a explicação... A explicação menciona "permissões temporárias".
        explanation: "As funções do IAM (IAM Roles) são uma forma de conceder permissões temporárias a entidades (usuários ou serviços) que precisam acessar recursos da AWS, o que é ideal para cenários onde as responsabilidades mudam.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "184. Uma empresa quer projetar um aplicativo web confiável hospedado no Amazon EC2. Qual abordagem alcançará esse objetivo?",
        options: [ "Lançar instâncias EC2 grandes na mesma Zona de Disponibilidade.", "Espalhar instâncias EC2 em mais de um grupo de segurança.", "Espalhar instâncias EC2 em mais de uma Zona de Disponibilidade.", "Usar uma Imagem de Máquina da Amazon (AMI) do AWS Marketplace." ],
        correctAnswer: "c",
        explanation: "Espalhar instâncias EC2 em múltiplas Zonas de Disponibilidade (Multi-AZ) é a prática padrão para garantir alta disponibilidade e confiabilidade, protegendo contra falhas em um único data center.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "185. Qual é a responsabilidade do cliente ao usar o AWS Lambda de acordo com o modelo de responsabilidade compartilhada da AWS?",
        options: [ "Gerenciar o código dentro da função Lambda", "Confirmar se o hardware está funcionando no data center", "Aplicar patches no sistema operacional", "Desligar funções Lambda quando não estiverem mais em uso" ],
        correctAnswer: "a",
        explanation: "No modelo serverless do Lambda, a AWS gerencia o hardware, o SO e o runtime. O cliente é responsável apenas por gerenciar seu próprio código e as permissões do IAM associadas.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "186. Uma equipe de desenvolvimento quer implantar vários ambientes de teste para um aplicativo de forma rápida e repetível. Qual serviço da AWS a equipe deve usar?",
        options: [ "Amazon EC2", "AWS CloudFormation", "Amazon QuickSight", "Amazon Elastic Container Service (Amazon ECS)" ],
        correctAnswer: "b",
        explanation: "O AWS CloudFormation (Infraestrutura como Código) permite definir e provisionar infraestrutura de forma consistente e repetível usando modelos (templates).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "187. Um desenvolvedor deseja implantar um aplicativo rapidamente na AWS sem criar manualmente os recursos necessários. Qual serviço da AWS atenderá a esses requisitos?",
        options: [ "Amazon EC2", "AWS Elastic Beanstalk", "AWS CodeBuild", "Amazon Personalize" ],
        correctAnswer: "b",
        explanation: "O AWS Elastic Beanstalk (PaaS) permite que os desenvolvedores façam o upload do código, e o serviço lida automaticamente com o provisionamento de capacidade, balanceamento de carga, escalonamento e monitoramento.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "188. Quais serviços da AWS uma empresa pode usar para alcançar uma arquitetura fracamente acoplada? (Selecione DUAS.)",
        options: [ "Amazon Workspaces", "Amazon Simple Queue Service (Amazon SQS)", "Amazon Connect", "AWS Trusted Advisor", "AWS Step Functions" ],
        correctAnswer: ["b", "e"],
        explanation: "O Amazon SQS (filas de mensagens) e o AWS Step Functions (orquestração de fluxos de trabalho) são serviços-chave usados para desacoplar componentes de uma aplicação.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "189. Uma empresa precisa controlar o tráfego de entrada e saída para uma instância do Amazon EC2. Qual serviço ou recurso da AWS a empresa pode associar à instância EC2 para atender a esse requisito?",
        options: [ "Network ACL", "Grupo de segurança", "AWS WAF", "Tabelas de rotas da VPC" ],
        correctAnswer: "b",
        explanation: "Um Grupo de Segurança (Security Group) atua como um firewall stateful no nível da instância (ENI) para controlar o tráfego de entrada e saída.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "190. Uma empresa tem 5 TB de dados armazenados no Amazon S3. A empresa planeja ocasionalmente executar consultas nos dados para análise. Qual serviço da AWS a empresa deve usar para executar essas consultas da maneira MAIS econômica?",
        options: [ "A. Amazon Redshift", "B. Amazon Athena", "C. Amazon Kinesis", "D. Amazon RDS" ],
        correctAnswer: "b",
        explanation: "O Amazon Athena é um serviço de análise interativo sem servidor que permite aos usuários executar consultas SQL em dados armazenados no Amazon S3. É ideal para consultas ocasionais, pois você paga apenas pelas consultas que executa.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "191. Uma empresa quer migrar seu banco de dados para um serviço gerenciado da AWS compatível com o PostgreSQL. Quais serviços da AWS atenderão a esses requisitos? (Selecione DOIS)",
        options: [ "A. Amazon Athena", "B. Amazon RDS", "C. Amazon EC2", "D. Amazon DynamoDB", "E. Amazon Aurora" ],
        correctAnswer: ["b", "e"],
        explanation: "O Amazon RDS e o Amazon Aurora são serviços gerenciados da AWS que suportam o mecanismo de banco de dados PostgreSQL. O Amazon RDS facilita a configuração, operação e escalonamento, enquanto o Amazon Aurora é compatível com PostgreSQL e oferece maior desempenho.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "192. O aplicativo de uma empresa tem alto uso de clientes em determinados momentos do dia. A empresa quer reduzir o número de instâncias do Amazon EC2 em execução quando o uso do aplicativo é baixo. Qual serviço da AWS ou opção de compra de instâncias a empresa deve usar para atender a esse requisito?",
        options: [ "A. Planos de Economia de Instâncias EC2", "B. Instâncias Spot", "C. Instâncias Reservadas", "D. Auto Scaling do Amazon EC2" ],
        correctAnswer: "d",
        explanation: "O Auto Scaling do Amazon EC2 ajusta automaticamente o número de instâncias EC2 com base na demanda (escalando para mais instâncias em picos e reduzindo quando o uso é baixo).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "193. Uma empresa está executando um aplicativo monolítico local que não escala e é difícil de manter. A empresa tem um plano para migrar o aplicativo para a AWS e dividi-lo em microsserviços. Qual prática recomendada do AWS Well-Architected Framework a empresa está seguindo com esse plano?",
        options: [ "A. Integrar testes funcionais como parte da implantação na AWS.", "B. Usar automação para implantar mudanças.", "C. Implantar o aplicativo em vários locais.", "D. Implementar dependências fracamente acopladas." ],
        correctAnswer: "d",
        explanation: "Dividir um monolito em microsserviços é um exemplo clássico de implementação de dependências fracamente acopladas, um princípio de design chave para confiabilidade e escalabilidade.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "194. Qual serviço ou recurso da AWS permite que os usuários criptografem dados em repouso no Amazon S3?",
        options: [ "A. Políticas do IAM", "B. Criptografia do lado do servidor", "C. Amazon GuardDuty", "D. Criptografia do lado do cliente" ],
        correctAnswer: "b",
        explanation: "A criptografia do lado do servidor (SSE) é um recurso do Amazon S3 que criptografa um objeto antes de salvá-lo em disco e o descriptografa ao fazer o download.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "195. Um engenheiro de TI precisa acessar os serviços da AWS a partir de um aplicativo local. Quais credenciais ou chaves o aplicativo precisa para autenticação?",
        options: [ "A. Nome de usuário e senha da conta AWS", "B. Chave de acesso e segredo do IAM", "C. Pares de chaves do Amazon EC2", "D. Chaves do AWS Key Management Service (AWS KMS)" ],
        correctAnswer: "b",
        explanation: "As chaves de acesso do IAM (ID da chave de acesso e chave de acesso secreta) são credenciais de longo prazo usadas para assinar solicitações programáticas (via API/SDK) de aplicativos locais ou de terceiros.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "196. Uma empresa quer migrar seu aplicativo de computação de alto desempenho (HPC) para instâncias do Amazon EC2. O aplicativo tem vários componentes e deve ter tolerância a falhas e capacidade de failover automático. Qual solução de infraestrutura da AWS atenderá a esses requisitos com a MENOR latência entre os componentes?",
        options: [ "A. Múltiplas regiões da AWS", "B. Múltiplas localizações de borda", "C. Múltiplas zonas de disponibilidade", "D. Caches de borda regionais" ],
        correctAnswer: "c",
        explanation: "Múltiplas Zonas de Disponibilidade dentro da mesma região fornecem tolerância a falhas (são fisicamente separadas) e mantêm a menor latência (são conectadas por rede de alta velocidade)."
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "197. A elasticidade na nuvem da AWS se refere a qual dos seguintes? (Selecione DUAS.)",
        options: [ "A. Com que rapidez uma instância do Amazon EC2 pode ser reiniciada", "B. A capacidade de ajustar os recursos conforme a demanda muda", "C. A quantidade máxima de RAM que uma instância do Amazon EC2 pode usar", "D. O modelo de cobrança pague pelo que usar", "E. Com que facilidade os recursos podem ser obtidos quando necessário" ],
        correctAnswer: ["b", "e"],
        explanation: "Elasticidade é a capacidade de adquirir recursos quando você precisa (escalar para cima/fora) e liberar recursos quando não precisa mais deles (escalar para baixo/dentro), ajustando-se à demanda.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "198. Quais serviços ou recursos da AWS permitem que os usuários criem uma conexão de rede entre duas VPCs? (Selecione DUAS.)",
        options: [ "A. Endpoints da VPC", "B. Amazon Route 53", "C. Emparelhamento de VPC", "D. AWS Direct Connect", "E. AWS Transit Gateway" ],
        correctAnswer: ["c", "e"],
        explanation: "O Emparelhamento de VPC (VPC Peering) conecta duas VPCs. O AWS Transit Gateway atua como um hub central para conectar várias VPCs e redes locais.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "199. Uma empresa tem uma biblioteca de fitas físicas para armazenar backups de dados. A biblioteca de fitas está ficando sem espaço. A empresa precisa estender a capacidade da biblioteca de fitas para a nuvem da AWS. Qual serviço da AWS a empresa deve usar para atender a esse requisito?",
        options: [ "A. Amazon Elastic File System (Amazon EFS)", "B. Amazon Elastic Block Store (Amazon EBS)", "C. Amazon S3", "D. AWS Storage Gateway" ],
        correctAnswer: "d",
        explanation: "O AWS Storage Gateway, especificamente o Tape Gateway, permite que você substitua backups em fita locais por fitas virtuais armazenadas na nuvem AWS sem alterar seus fluxos de trabalho de backup existentes.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "200. Qual serviço da AWS fornece criptografia em repouso para o Amazon RDS e para os volumes do Amazon Elastic Block Store (Amazon EBS)?",
        options: [ "A. AWS Lambda", "B. AWS Key Management Service (AWS KMS)", "C. AWS WAF", "D. Amazon Rekognition" ],
        correctAnswer: "b",
        explanation: "O AWS Key Management Service (AWS KMS) é um serviço gerenciado usado para criar e controlar as chaves de criptografia usadas para criptografar seus dados em serviços integrados, como RDS e EBS.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "201. Uma empresa está executando seu aplicativo na nuvem da AWS. A empresa deseja revisar periodicamente sua conta da AWS em busca de oportunidades de otimização de custos. Qual serviço ou ferramenta da AWS a empresa pode usar para atender a esses requisitos?",
        options: [ "A. AWS Cost Explorer", "B. AWS Trusted Advisor", "C. AWS Pricing Calculator", "D. AWS Budgets" ],
        correctAnswer: "a", // Nota: Trusted Advisor também está correto, mas Cost Explorer é a ferramenta principal para *análise* e *revisão*.
        explanation: "O AWS Cost Explorer é a ferramenta principal para visualizar, entender e gerenciar seus custos e uso da AWS ao longo do tempo, permitindo revisões e análises de otimização.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "202. Qual serviço da AWS pode identificar quando uma instância do Amazon EC2 foi encerrada?",
        options: [ "A. AWS Identity and Access Management (IAM)", "B. AWS CloudTrail", "C. AWS Compute Optimizer", "D. Amazon EventBridge" ],
        correctAnswer: "b",
        explanation: "O AWS CloudTrail registra todas as chamadas de API feitas em sua conta, incluindo o evento 'TerminateInstances', que identifica quem ou o quê encerrou uma instância EC2.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "203. Uma empresa está operando várias fábricas... precisa da capacidade de processar dados, armazenar dados e executar aplicativos com... baixa latência [localmente]. Qual serviço da AWS a empresa deve usar?",
        options: [ "A. AWS IoT Greengrass", "B. AWS Lambda", "C. AWS Outposts", "D. AWS Snowball Edge" ],
        correctAnswer: "c",
        explanation: "O AWS Outposts é um serviço totalmente gerenciado que estende a infraestrutura, os serviços, as APIs e as ferramentas da AWS para praticamente qualquer data center ou instalação local para uma experiência híbrida consistente, ideal para baixa latência local.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "204. Uma empresa criou um relatório de custo e uso da AWS e deseja visualizar o relatório. Qual serviço da AWS a empresa deve usar para ingerir e exibir essas informações?",
        options: [ "A. Amazon QuickSight", "B. Amazon Pinpoint", "C. Amazon Neptune", "D. Amazon Kinesis" ],
        correctAnswer: "a",
        explanation: "O Amazon QuickSight é um serviço de business intelligence (BI) que pode se conectar a várias fontes de dados, incluindo relatórios de Custo e Uso (CUR) armazenados no S3, para criar painéis e visualizações.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "205. Uma empresa possui um grande número de instâncias Linux do Amazon EC2... precisam acessar um conjunto comum de arquivos. Qual serviço... a empresa deve usar?",
        options: [ "A. AWS Backup", "B. Amazon Elastic File System (Amazon EFS)", "C. Amazon Elastic Block Store (Amazon EBS)", "D. AWS Snowball Edge Storage Optimized" ],
        correctAnswer: "b",
        explanation: "O Amazon EFS é um sistema de arquivos NFS gerenciado que pode ser montado e acessado simultaneamente por muitas instâncias EC2, mesmo em diferentes AZs.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "206. Qual serviço da AWS fornece armazenamento que pode ser montado em várias instâncias do Amazon EC2?",
        options: [ "A. Amazon Workspaces", "B. Amazon Elastic File System (Amazon EFS)", "C. AWS Database Migration Service (AWS DMS)", "D. AWS Snowball Edge" ],
        correctAnswer: "b",
        explanation: "O Amazon EFS é um serviço de armazenamento de arquivos (NFS) que pode ser montado e acessado por múltiplas instâncias EC2 ao mesmo tempo.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "207. Uma empresa deseja integrar o processamento de linguagem natural (NLP) em painéis de business intelligence (BI). A empresa quer fazer perguntas... e receber respostas com visualizações relevantes. Qual serviço... atenderá a esses requisitos?",
        options: [ "A. Amazon Macie", "B. Amazon Rekognition", "C. Amazon QuickSight Q", "D. Amazon Lex" ],
        correctAnswer: "c",
        explanation: "O Amazon QuickSight Q é um recurso do QuickSight que usa NLP (ML) para permitir que os usuários façam perguntas sobre seus dados em linguagem natural e recebam respostas e visualizações.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "208. Quais serviços da AWS podem ser usados para armazenar arquivos? (Selecione DUAS.)",
        options: [ "A. Amazon S3", "B. AWS Lambda", "C. Amazon Elastic Block Store (Amazon EBS)", "D. Amazon SageMaker", "E. AWS Storage Gateway" ],
        correctAnswer: ["a", "c"], // Nota: EFS também estaria correto, mas EBS e S3 são as opções mais diretas de "armazenamento".
        explanation: "Amazon S3 (armazenamento de objetos) e Amazon EBS (armazenamento em blocos, que suporta um sistema de arquivos) são serviços fundamentais para armazenar dados/arquivos.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "209. Uma empresa deseja lançar seu aplicativo web em uma segunda região da AWS. A empresa precisa determinar quais serviços devem ser configurados regionalmente... Quais serviços... podem ser configurados no nível da região? (Selecione DOIS.)",
        options: [ "A. Amazon EC2", "B. Amazon Route 53", "C. Amazon CloudFront", "D. AWS WAF", "E. Amazon DynamoDB" ],
        correctAnswer: ["a", "e"],
        explanation: "Instâncias EC2 e Tabelas DynamoDB (base) são recursos regionais. Route 53, CloudFront e WAF (global) são serviços globais, embora possam ser configurados para interagir com recursos regionais.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "210. Qual serviço da AWS fornece a capacidade de gerenciar a infraestrutura como código?",
        options: [ "A. AWS CodePipeline", "B. AWS CodeDeploy", "C. AWS Direct Connect", "D. AWS CloudFormation" ],
        correctAnswer: "d",
        explanation: "O AWS CloudFormation é o serviço de Infraestrutura como Código (IaC) da AWS, permitindo provisionar e gerenciar recursos usando templates (JSON/YAML).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "211. Uma equipe de pesquisadores vai coletar dados em locais remotos... Muitos locais não têm conectividade com a internet. A equipe precisa capturar os dados no campo e transferi-los para a nuvem da AWS posteriormente. Qual serviço... suportará esses requisitos?",
        options: [ "A. AWS Outposts", "B. AWS Transfer Family", "C. AWS Snow Family", "D. AWS Migration Hub" ],
        correctAnswer: "c",
        explanation: "A AWS Snow Family (como Snowball Edge ou Snowcone) são dispositivos físicos robustos projetados para coleta e processamento de dados em locais remotos ou desconectados para posterior transferência física para a AWS.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "212. Uma empresa deseja definir metas de gastos da AWS e rastrear os custos em relação a essas metas. Qual ferramenta... a empresa deve usar?",
        options: [ "A. AWS Cost Explorer", "B. AWS Budgets", "C. Relatório de Custo e Uso da AWS", "D. Planos de Economia" ],
        correctAnswer: "b",
        explanation: "O AWS Budgets é a ferramenta específica para definir orçamentos personalizados e receber alertas quando os custos ou o uso excedem (ou estão previstos para exceder) esses limites.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "213. Uma empresa precisa de um servidor de arquivos totalmente gerenciado que suporte nativamente cargas de trabalho e sistemas de arquivos da Microsoft... e suporte o protocolo SMB. Qual serviço...?",
        options: [ "A. Amazon Elastic File System (Amazon EFS)", "B. Amazon FSx for Lustre", "C. Amazon FSx for Windows File Server", "D. Amazon Elastic Block Store (Amazon EBS)" ],
        correctAnswer: "c",
        explanation: "O Amazon FSx for Windows File Server é o serviço específico que fornece um sistema de arquivos Windows nativo totalmente gerenciado, suportando o protocolo SMB.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "214. Uma empresa precisa aplicar regras de segurança a uma sub-rede para instâncias do Amazon EC2. Qual serviço... fornece essa funcionalidade?",
        options: [ "A. ACLs de rede", "B. Grupos de segurança", "C. AWS Certificate Manager (ACM)", "D. AWS Config" ],
        correctAnswer: "a",
        explanation: "As ACLs de Rede (Network ACLs) atuam como um firewall no nível da *sub-rede* (controlando tráfego de entrada e saída da sub-rede). Grupos de segurança atuam no nível da instância.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "215. Uma empresa está executando uma carga de trabalho na nuvem da AWS. Qual prática recomendada da AWS garante a arquitetura MAIS econômica para a carga de trabalho?",
        options: [ "A. Acoplamento fraco", "B. Dimensionamento correto", "C. Cache", "D. Redundância" ],
        correctAnswer: "b",
        explanation: "Dimensionamento correto (Right Sizing) é o processo de selecionar o tipo e tamanho de recurso mais apropriado (e econômico) para sua carga de trabalho, evitando superprovisionamento.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "216. Qual serviço da AWS pode fornecer uma conexão de rede dedicada com baixa latência consistente do ambiente local para a nuvem da AWS?",
        options: [ "A. Amazon VPC", "B. Amazon Kinesis Data Streams", "C. AWS Direct Connect", "D. Amazon OpenSearch Service" ],
        correctAnswer: "c",
        explanation: "O AWS Direct Connect é um serviço que fornece uma conexão de rede dedicada (privada e consistente) do seu ambiente local para a AWS.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "217. Qual modelo de precificação de instâncias do Amazon EC2 pode fornecer descontos de até 90%?",
        options: [ "A. Instâncias Reservadas", "B. Sob Demanda", "C. Hosts Dedicados", "D. Instâncias Spot" ],
        correctAnswer: "d",
        explanation: "As Instâncias Spot utilizam capacidade ociosa do EC2 e oferecem os maiores descontos (até 90% em relação ao Sob Demanda), mas podem ser interrompidas.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "218. Qual serviço da AWS permite que os usuários descubram e protejam dados confidenciais armazenados em buckets do Amazon S3?",
        options: [ "A. Amazon Macie", "B. Amazon Detective", "C. Amazon GuardDuty", "D. AWS IAM Access Analyzer" ],
        correctAnswer: "a",
        explanation: "O Amazon Macie é um serviço de segurança de dados que usa machine learning para descobrir, classificar e proteger automaticamente dados confidenciais no Amazon S3.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "219. Uma empresa precisa de um relatório histórico sobre como suas instâncias do Amazon EC2 foram modificadas no mês passado. Qual serviço da AWS pode ser usado para atender a esse requisito?",
        options: [ "A. AWS Service Catalog", "B. AWS Config", "C. Amazon CloudWatch", "D. AWS Artifact" ],
        correctAnswer: "b",
        explanation: "O AWS Config é um serviço que permite avaliar, auditar e avaliar as configurações de seus recursos. Ele registra continuamente as alterações de configuração dos recursos.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "220. De acordo com o modelo de responsabilidade compartilhada da AWS, qual tarefa é responsabilidade do cliente?",
        options: [ "A. Manter a infraestrutura necessária para executar o AWS Lambda", "B. Atualizar o sistema operacional das instâncias do Amazon DynamoDB", "C. Manter a infraestrutura do Amazon S3", "D. Atualizar o sistema operacional convidado nas instâncias do Amazon EC2" ],
        correctAnswer: "d",
        explanation: "Para serviços IaaS como o EC2, a AWS gerencia o hipervisor, mas o cliente é responsável por tudo 'dentro' da instância, incluindo o sistema operacional convidado e seus patches."
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "221. Uma empresa deseja integrar seu site de compras online com credenciais de login de mídia social. Qual serviço da AWS a empresa pode usar para fazer essa integração?",
        options: [ "A. AWS Directory Service", "B. AWS Identity and Access Management (IAM)", "C. Amazon Cognito", "D. AWS IAM Identity Center (AWS Single Sign-On)" ],
        correctAnswer: "c",
        explanation: "O Amazon Cognito (especificamente os Pools de Identidade e Pools de Usuários) permite adicionar inscrição, login e controle de acesso a aplicativos web e móveis, incluindo federação com provedores sociais (Facebook, Google, etc.).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "222. Qual serviço ou recurso da AWS está associado a uma sub-rede em uma VPC e é usado para controlar o tráfego de entrada e saída?",
        options: [ "A. Amazon Inspector", "B. ACLs de rede", "C. AWS Shield", "D. VPC Flow Logs" ],
        correctAnswer: "b",
        explanation: "As ACLs de Rede (Network ACLs) são firewalls stateless que operam no nível da sub-rede, controlando o tráfego que entra e sai da(s) sub-rede(s) associada(s).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "223. Qual vantagem da computação em nuvem uma empresa está aplicando quando usa regiões da AWS para aumentar a disponibilidade do aplicativo para usuários em diferentes países?",
        options: [ "A. Precificação pague pelo uso", "B. Previsão de capacidade", "C. Economias de escala", "D. Alcance global" ],
        correctAnswer: "d",
        explanation: "A capacidade de implantar aplicativos em várias regiões ao redor do mundo é a vantagem do Alcance Global (Go Global in Minutes).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "224. Quais tarefas são responsabilidade do cliente, de acordo com o modelo de responsabilidade compartilhada da AWS? (Selecione DUAS.)",
        options: [ "A. Aplicar patches no sistema operacional do Amazon RDS.", "B. Atualizar o firmware da infraestrutura de rede.", "C. Gerenciar a criptografia de dados.", "D. Manter o controle de acesso físico em uma região da AWS.", "E. Conceder acesso de privilégio mínimo aos usuários do IAM." ],
        correctAnswer: ["c", "e"],
        explanation: "O cliente é responsável pela 'segurança NA nuvem'. Isso inclui gerenciar seus próprios dados (incluindo criptografia) e gerenciar quem tem acesso a quê (permissões IAM). A AWS é responsável pelos patches do RDS (serviço gerenciado), firmware e acesso físico.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "225. Uma empresa está armazenando dados confidenciais de clientes em um bucket do Amazon S3. A empresa deseja proteger os dados contra exclusão ou sobrescrita acidental. Qual recurso do S3 a empresa deve usar para atender a esses requisitos?",
        options: [ "A. Regras de ciclo de vida do S3", "B. Versionamento do S3", "C. Políticas de bucket do S3", "D. Criptografia do lado do servidor do S3" ],
        correctAnswer: "b",
        explanation: "O Versionamento do S3 mantém múltiplas versões de um objeto no mesmo bucket, permitindo recuperar objetos que foram sobrescritos ou excluídos acidentalmente.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "226. Um engenheiro de software deseja lançar uma máquina virtual (VM) e um banco de dados MySQL na AWS. Qual serviço da AWS atenderá a esses requisitos com o MENOR esforço operacional?",
        options: [ "A. Amazon Elastic Container Service (Amazon ECS)", "B. AWS Elastic Beanstalk", "C. Amazon Lightsail", "D. Amazon EC2" ],
        correctAnswer: "b", // Nota: Lightsail também é uma opção forte de baixo esforço.
        explanation: "O AWS Elastic Beanstalk (PaaS) permite que você apenas faça o upload do seu aplicativo. Ele lida automaticamente com o provisionamento de recursos (como instâncias EC2 e bancos de dados RDS) com esforço operacional mínimo.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "227. Uma empresa deseja implantar aplicativos na nuvem da AWS o mais rápido possível. A empresa também precisa minimizar a complexidade relacionada ao gerenciamento de recursos da AWS. Qual serviço da AWS a empresa deve usar para atender a esses requisitos?",
        options: [ "A. AWS Config", "B. AWS Elastic Beanstalk", "C. Amazon EC2", "D. Amazon Personalize" ],
        correctAnswer: "b",
        explanation: "O AWS Elastic Beanstalk é o serviço PaaS que permite aos clientes implantar aplicativos rapidamente, pois ele lida automaticamente com a implantação, provisionamento, balanceamento de carga e auto-scaling.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "228. Uma empresa deseja dar aos seus clientes a capacidade de visualizar dados específicos que estão hospedados em buckets do Amazon S3. A empresa deseja manter o controle sobre os conjuntos de dados completos que a empresa compartilha com os clientes. Qual recurso do S3 atenderá a esses requisitos?",
        options: [ "A. S3 Storage Lens", "B. S3 Cross-Region Replication (CRR)", "C. S3 Versioning", "D. S3 Access Points" ],
        correctAnswer: "d",
        explanation: "Os S3 Access Points (Pontos de Acesso) são nomes de host exclusivos com políticas de acesso distintas, facilitando o gerenciamento de acesso a dados em escala para conjuntos de dados compartilhados no S3.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "229. Uma empresa está executando seu aplicativo na nuvem da AWS e deseja se proteger contra um ataque DDoS. A equipe de segurança da empresa deseja visibilidade quase em tempo real dos ataques DDoS. Qual serviço... atenderá a esses requisitos com os recursos MAIS avançados...?",
        options: [ "A. AWS Shield Advanced", "B. AWS Shield", "C. Amazon GuardDuty", "D. ACLs de rede" ],
        correctAnswer: "a",
        explanation: "O AWS Shield Advanced fornece proteção DDoS gerenciada mais robusta, visibilidade quase em tempo real e acesso 24x7 à Equipe de Resposta a DDoS (DRT) da AWS.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "230. Qual é um benefício da computação sem servidor (serverless) da AWS?",
        options: [ "A. Implantação e gerenciamento de aplicativos não são necessários", "B. A segurança do aplicativo será totalmente gerenciada pela AWS", "C. Monitoramento e registro em log não são necessários", "D. O gerenciamento da infraestrutura é transferido para a AWS" ],
        correctAnswer: "d",
        explanation: "Na computação sem servidor, a AWS gerencia a infraestrutura (provisionamento, escalonamento, patches de servidores), permitindo que você se concentre na lógica do aplicativo.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "231. Uma empresa precisa contratar consultores terceirizados para ajudar a manter e suportar seu ambiente AWS... Qual serviço ou recurso da AWS atenderá a esses requisitos?",
        options: [ "A. AWS Support", "B. AWS Organizations", "C. AWS Service Catalog", "D. AWS Partner Network (APN)" ],
        correctAnswer: "d",
        explanation: "O AWS Partner Network (APN) é a comunidade global de parceiros de consultoria e tecnologia que oferecem serviços e soluções para clientes da AWS.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "232. Uma empresa deseja garantir que todas as suas instâncias do Amazon EC2 tenham patches de sistema operacional em conformidade. Qual serviço da AWS atenderá a esses requisitos?",
        options: [ "A. AWS Compute Optimizer", "B. AWS Elastic Beanstalk", "C. AWS AppSync", "D. AWS Systems Manager" ],
        correctAnswer: "d",
        explanation: "O AWS Systems Manager (especificamente o Patch Manager) permite automatizar o processo de aplicação de patches em grandes grupos de instâncias EC2 para conformidade.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "233. Uma empresa de comércio eletrônico migrou sua infraestrutura de TI de um data center local para a nuvem da AWS. Qual custo é responsabilidade direta da empresa?",
        options: [ "A. Custo de licenças de software de aplicativos", "B. Custo da infraestrutura de hardware na AWS", "C. Custo de energia para os servidores da AWS", "D. Custo de segurança física para o data center da AWS" ],
        correctAnswer: "a",
        explanation: "A AWS é responsável pelos custos de hardware, energia e segurança física (segurança DA nuvem). O cliente ainda é responsável pelos custos de licenciamento de seus próprios aplicativos (segurança NA nuvem).",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "234. Uma empresa... deseja gerenciar e governar centralmente seus ambientes de nuvem... automatizar a criação de contas, aplicar SCPs e simplificar faturamento. Qual serviço...?",
        options: [ "A. AWS Organizations", "B. Cost Explorer", "C. AWS Budgets", "D. AWS Trusted Advisor" ],
        correctAnswer: "a",
        explanation: "O AWS Organizations é o serviço projetado para gerenciamento centralizado de múltiplas contas, permitindo faturamento consolidado e aplicação de Políticas de Controle de Serviço (SCPs)."
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "235. Uma empresa usa o AWS Organizations. A empresa deseja aplicar as melhores práticas de segurança do AWS Well-Architected Framework a todas as suas contas da AWS. Qual serviço da AWS atenderá a esses requisitos?",
        options: [ "A. Amazon Macie", "B. Amazon Detective", "C. AWS Control Tower", "D. AWS Secrets Manager" ],
        correctAnswer: "c",
        explanation: "O AWS Control Tower é a maneira mais fácil de configurar e governar um ambiente seguro e de várias contas da AWS, aplicando 'guardrails' (baseados em melhores práticas) a todas as contas."
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "236. Uma empresa incentiva suas equipes a testarem regularmente cenários de falhas... Qual pilar do AWS Well-Architected Framework essa filosofia representa?",
        options: [ "A. Excelência operacional", "B. Otimização de custos", "C. Eficiência de desempenho", "D. Segurança" ],
        correctAnswer: "a", // Nota: Também se sobrepõe fortemente à Confiabilidade.
        explanation: "O pilar de Excelência Operacional inclui o princípio de 'Realizar operações como código' e 'Aprender com todas as falhas operacionais', o que inclui testar cenários de falha.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "237. Uma empresa quer migrar suas cargas de trabalho locais para a AWS Cloud. A empresa quer separar as cargas de trabalho para atribuição de custos a diferentes departamentos. Quais serviços ou recursos da AWS atendem a esses requisitos? (Selecione DOIS.)",
        options: [ "A. Grupos de colocação", "B. Faturamento consolidado", "C. Localizações de borda", "D. AWS Config", "E. Múltiplas contas AWS" ],
        correctAnswer: ["b", "e"],
        explanation: "Usar Múltiplas Contas AWS (uma para cada departamento) e agregá-las com Faturamento Consolidado (via AWS Organizations) é a melhor prática para separação de custos e governança.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "238. Uma empresa deseja altos níveis de detecção e mitigação em quase tempo real (NRT) contra ataques distribuídos de negação de serviço (DDoS)... Qual serviço da AWS a empresa deve usar?",
        options: [ "A. Amazon GuardDuty", "B. Amazon Inspector", "C. AWS Shield Advanced", "D. Amazon Macie" ],
        correctAnswer: "c",
        explanation: "O AWS Shield Advanced oferece níveis mais altos de proteção contra ataques DDoS, mitigação NRT e acesso à Equipe de Resposta a DDoS (DRT) da AWS.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "239. Quais dos seguintes serviços podem ser usados para bloquear o tráfego de rede para uma instância? (Selecione DOIS.)",
        options: [ "A. Grupos de segurança", "B. Registros de fluxo do Amazon VPC", "C. ACLs de rede", "D. Amazon CloudWatch", "E. AWS CloudTrail" ],
        correctAnswer: ["a", "c"],
        explanation: "Grupos de Segurança (stateful, nível de instância) e ACLs de Rede (stateless, nível de sub-rede) são os dois principais firewalls usados para bloquear/permitir tráfego de rede.",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "240. Uma empresa está migrando suas aplicações... para a AWS Cloud. A empresa deseja garantir que as aplicações sejam atribuídas apenas às permissões mínimas necessárias... Qual serviço da AWS atende a esses requisitos?",
        options: [ "A. AWS Identity and Access Management (IAM)", "B. Amazon CloudWatch", "C. Amazon Macie", "D. Amazon GuardDuty" ],
        correctAnswer: "a",
        explanation: "O AWS Identity and Access Management (IAM) é o serviço usado para gerenciar permissões e garantir que usuários e serviços sigam o princípio do privilégio mínimo.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "241. Qual é o plano de suporte da AWS menos caro que fornece o conjunto completo de verificações de melhores práticas do AWS Trusted Advisor para otimização de custos?",
        options: [ "A. Suporte Empresarial da AWS", "B. Suporte de Negócios da AWS", "C. Suporte para Desenvolvedores da AWS", "D. Suporte Básico da AWS" ],
        correctAnswer: "b",
        explanation: "O plano Business é o plano mais barato que oferece o conjunto *completo* de verificações do Trusted Advisor. O Developer oferece apenas um conjunto limitado e o Basic não oferece verificações de otimização.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "242. Um desenvolvedor foi contratado por uma grande empresa e precisa de credenciais da AWS. Quais são as melhores práticas de segurança que devem ser seguidas? (Selecione DUAS.)",
        options: [ "A. Conceder ao desenvolvedor acesso apenas aos recursos da AWS necessários para realizar o trabalho.", "B. Compartilhar as credenciais do usuário raiz da conta AWS com o desenvolvedor.", "C. Adicionar o desenvolvedor ao grupo de administradores no AWS IAM.", "D. Configurar uma política de senha que garanta que a senha do desenvolvedor não possa ser alterada.", "E. Garantir que a política de senha da conta exija um comprimento mínimo." ],
        correctAnswer: ["a", "e"],
        explanation: "As melhores práticas são aplicar o princípio do privilégio mínimo (A) e impor políticas de senha fortes (E).",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "243. Uma empresa quer monitorar grupos de segurança mal configurados que permitem acesso irrestrito a portas específicas. Qual serviço da AWS atende a esse requisito?",
        options: [ "A. AWS Trusted Advisor", "B. Amazon CloudWatch", "C. Amazon GuardDuty", "D. AWS Health Dashboard" ],
        correctAnswer: "a",
        explanation: "O AWS Trusted Advisor (na categoria Segurança) verifica especificamente por grupos de segurança que permitem acesso irrestrito (0.0.0.0/0) a portas sensíveis.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "244. Uma empresa planeja migrar para a nuvem AWS. A empresa está reunindo informações sobre sua infraestrutura local... como nome do host, endereço IP e endereço MAC. Qual serviço da AWS atende a esses requisitos?",
        options: [ "A. AWS DataSync", "B. AWS Application Migration Service", "C. AWS Application Discovery Service", "D. AWS Database Migration Service (AWS DMS)" ],
        correctAnswer: "c",
        explanation: "O AWS Application Discovery Service é projetado especificamente para coletar informações sobre servidores locais (configuração, uso, dependências) para planejar uma migração.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "245. Uma empresa está utilizando uma plataforma de dados central para gerenciar vários tipos de dados... A empresa quer usar serviços da AWS para descobrir, transformar e visualizar os dados. Quais combinações... a empresa deve usar? (Selecione DOIS.)",
        options: [ "A. AWS Glue", "B. Amazon Elastic File System (Amazon EFS)", "C. Amazon Redshift", "D. Amazon QuickSight", "E. Amazon Quantum Ledger Database (Amazon QLDB)" ],
        correctAnswer: ["a", "d"], // Correção: Glue para (descobrir/transformar) e QuickSight para (visualizar). Redshift é para armazenamento (data warehouse).
        explanation: "O AWS Glue é usado para ETL (descobrir e transformar) dados. O Amazon QuickSight é usado para visualizar os dados (BI).",
        multiSelectExplicit: true
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "246. Uma empresa deseja monitorar e analisar continuamente seus registros de segurança de várias fontes da AWS. Qual serviço da AWS ela deve usar?",
        options: [ "A. AWS CloudTrail", "B. AWS Config", "C. Amazon CloudWatch Logs", "D. Amazon GuardDuty" ],
        correctAnswer: "d",
        explanation: "Amazon GuardDuty é o serviço de detecção de ameaças que monitora e analisa continuamente várias fontes de log (CloudTrail, logs de DNS, logs de fluxo VPC) em busca de atividade maliciosa.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "247. Uma empresa precisa de um armazenamento durável para conteúdo estático e uma infraestrutura de armazenamento de dados infinitamente escalável com o menor custo. Qual serviço da AWS a empresa deve escolher?",
        options: [ "A. Amazon Elastic Block Store (Amazon EBS)", "B. Amazon S3", "C. AWS Storage Gateway", "D. Amazon Elastic File System (Amazon EFS)" ],
        correctAnswer: "b",
        explanation: "Amazon S3 fornece armazenamento de objetos durável, 'infinitamente' escalável e de baixo custo, ideal para conteúdo estático e data lakes.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "248. Uma empresa quer assegurar que suas instâncias Amazon EC2 tenham alta disponibilidade e tolerância a falhas. Qual prática a empresa deve adotar?",
        options: [ "A. Distribuir instâncias entre múltiplas zonas de disponibilidade", "B. Utilizar instâncias Spot para todas as aplicações críticas", "C. Implementar instâncias EC2 em uma única zona de disponibilidade", "D. Selecionar um tipo de instância EC2 com o menor custo possível" ],
        correctAnswer: "a",
        explanation: "Distribuir instâncias entre múltiplas Zonas de Disponibilidade (que são data centers fisicamente separados) é a prática padrão para garantir alta disponibilidade e tolerância a falhas.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "249. Uma empresa quer automatizar o provisionamento, a configuração e o gerenciamento de seus recursos da AWS. Qual serviço da AWS ela deve usar?",
        options: [ "A. AWS CodeDeploy", "B. AWS Config", "C. AWS CloudFormation", "D. Amazon CloudWatch" ],
        correctAnswer: "c",
        explanation: "AWS CloudFormation (Infraestrutura como Código) é usado para automatizar o provisionamento e gerenciamento de recursos da AWS através de modelos.",
        multiSelectExplicit: false
    },
    {
        category: "SIMULADO FABRÍCIO FELIX",
        question: "250. Qual é a responsabilidade do cliente no modelo de responsabilidade compartilhada da AWS ao usar o Amazon RDS?",
        options: [ "A. Instalar patches no sistema operacional do banco de dados", "B. Gerenciar a instância física subjacente ao banco de dados", "C. Aplicar patches no software do banco de dados", "D. Controlar o acesso aos dados no banco de dados" ],
        correctAnswer: "d",
        explanation: "Ao usar um serviço gerenciado como o RDS, a AWS gerencia os patches do SO e do software do BD. O cliente ainda é responsável por 'quem' pode acessar os dados (configuração de rede/IAM/senhas) e pelos dados em si.",
        multiSelectExplicit: false
    }, 
    // ==============================================================
    // PERGUNTAS PAULO
    // ==============================================================
    {
        category: "PERGUNTAS PAULO",
        question: "1. Você está criando um sistema de backup automatizado para seus dados em um ambiente corporativo. Qual dos seguintes serviços da AWS seria mais apropriado para garantir que seus dados estejam protegidos e possam ser restaurados rapidamente em caso de falha?",
        options: [
            "Amazon S3 Glacier",
            "AWS Backup",
            "AWS Snowball",
            "Amazon S3 Cross-Region Replication (CRR)"
        ],
        correctAnswer: "b",
        explanation: "O AWS Backup é um serviço gerenciado que facilita o backup automatizado e centralizado de dados em vários serviços da AWS. Ele permite a configuração de políticas de backup, gerenciamento de ciclo de vida e restauração de dados com facilidade. As demais opções (a, c, d) não são tão apropriadas para backup automatizado e contínuo.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "2. Sua empresa está planejando implementar uma arquitetura de microsserviços usando contêineres Docker. Qual dos seguintes serviços da AWS seria a melhor escolha para orquestrar e gerenciar esses contêineres?",
        options: [
            "AWS Elastic Beanstalk",
            "Amazon ECS",
            "AWS OpsWorks",
            "AWS CloudFormation"
        ],
        correctAnswer: "b",
        explanation: "O Amazon ECS (Elastic Container Service) é um serviço altamente escalável que permite orquestrar e gerenciar contêineres Docker, sendo ideal para ambientes de microsserviços. As outras opções (a, c, d) não oferecem a mesma flexibilidade e capacidade de orquestração de contêineres.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "3. Qual serviço da AWS você utilizaria para garantir que seus dados estejam criptografados em trânsito entre diferentes serviços da AWS, como entre um bucket S3 e uma instância EC2?",
        options: [
            "AWS Shield",
            "AWS Key Management Service (KMS)",
            "AWS Transit Gateway",
            "AWS Certificate Manager (ACM)"
        ],
        correctAnswer: "d",
        explanation: "O AWS Certificate Manager (ACM) facilita o provisionamento, gerenciamento e implantação de certificados SSL/TLS, que são usados para criptografar dados em trânsito. As outras opções (a, b, c) não são responsáveis pela criptografia de dados em trânsito.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "4. Sua empresa precisa de uma solução que garanta o armazenamento de objetos com alta durabilidade, permitindo o acesso frequente a esses dados. Qual solução da AWS oferece o melhor equilíbrio entre custo e desempenho para este caso?",
        options: [
            "Amazon S3 Standard",
            "Amazon S3 Intelligent-Tiering",
            "Amazon S3 One Zone-IA",
            "Amazon S3 Glacier Deep Archive"
        ],
        correctAnswer: "b",
        explanation: "O Amazon S3 Intelligent-Tiering oferece um equilíbrio entre custo e desempenho, movendo automaticamente objetos entre diferentes camadas de armazenamento com base em padrões de acesso. As demais opções (a, c, d) ou são mais caras, ou não oferecem a mesma flexibilidade, ou são destinadas a arquivamento de longo prazo.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "5. Sua empresa está planejando utilizar machine learning em um projeto para prever demandas de mercado. Qual serviço da AWS seria mais apropriado para cientistas de dados que desejam construir, treinar e implantar modelos de machine learning sem precisar gerenciar a infraestrutura subjacente?",
        options: [
            "Amazon SageMaker",
            "AWS Lambda",
            "Amazon EMR",
            "AWS Glue"
        ],
        correctAnswer: "a",
        explanation: "O Amazon SageMaker é um serviço gerenciado que permite construir, treinar e implantar modelos de machine learning de forma escalável e sem precisar gerenciar a infraestrutura. As outras opções (b, c, d) não são especificamente voltadas para o ciclo completo de machine learning.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "6. Você precisa automatizar o processo de implantação e gerenciamento de aplicativos em várias regiões da AWS. Qual dos seguintes serviços ajudaria a orquestrar essas implantações de forma eficaz?",
        options: [
            "AWS CloudFormation",
            "Amazon Lightsail",
            "AWS Elastic Beanstalk",
            "Amazon EC2 Auto Scaling"
        ],
        correctAnswer: "a",
        explanation: "AWS CloudFormation permite modelar e provisionar todos os recursos de infraestrutura de forma automatizada e consistente em várias regiões, ideal para a orquestração de implantações complexas. As demais opções não fornecem o mesmo nível de controle e automação em várias regiões.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "7. Para aumentar a resiliência e a disponibilidade de uma aplicação web, qual serviço da AWS permite distribuir o tráfego de entrada de forma automática entre múltiplas instâncias EC2 em várias zonas de disponibilidade?",
        options: [
            "Amazon Route 53",
            "AWS Direct Connect",
            "Amazon CloudFront",
            "Elastic Load Balancing"
        ],
        correctAnswer: "d",
        explanation: "Elastic Load Balancing distribui automaticamente o tráfego de entrada entre várias instâncias EC2 em várias zonas de disponibilidade, melhorando a resiliência e a disponibilidade da aplicação. As outras opções não têm a função primária de distribuir o tráfego de aplicação.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "8. Qual ferramenta da AWS permite aos desenvolvedores analisar e depurar aplicações em produção ao registrar detalhes de chamadas de API e rastrear solicitações e respostas?",
        options: [
            "AWS X-Ray",
            "Amazon Inspector",
            "AWS CloudTrail",
            "Amazon CloudWatch"
        ],
        correctAnswer: "a",
        explanation: "AWS X-Ray ajuda os desenvolvedores a analisar e depurar produções em aplicações, oferecendo detalhes de chamadas de API e rastreamento de solicitações e respostas. As outras opções não oferecem esse nível específico de análise e rastreamento para desenvolvedores.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "9. Se sua empresa precisa realizar análises complexas em grandes conjuntos de dados armazenados no Amazon S3, qual serviço da AWS é mais adequado para processar esses dados de forma escalável e econômica?",
        options: [
            "Amazon Redshift",
            "AWS Glue",
            "Amazon Athena",
            "Amazon EMR"
        ],
        correctAnswer: "c",
        explanation: "Amazon Athena é uma ferramenta de consulta SQL interativa que permite analisar dados diretamente no Amazon S3, sendo ideal para realizar análises complexas de forma escalável e econômica. As outras opções não oferecem a mesma facilidade de uso direto no S3 para análises complexas.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "10. Você deseja garantir a conformidade regulatória e gerenciar as configurações de segurança em toda a sua infraestrutura da AWS. Qual serviço fornece funcionalidades para monitoramento contínuo e avaliação de configurações para recursos da AWS?",
        options: [
            "AWS Config",
            "AWS Trusted Advisor",
            "AWS Security Hub",
            "Amazon GuardDuty"
        ],
        correctAnswer: "a",
        explanation: "AWS Config é projetado para monitorar, auditar e avaliar configurações de recursos da AWS para garantir a conformidade e a segurança em toda a infraestrutura. As outras opções, embora úteis para segurança e compliance, não oferecem o mesmo foco em gestão de configurações e avaliação contínua.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "11. Qual é a principal finalidade do Amazon EBS (Elastic Block Store)?",
        options: [
            "Armazenar grandes volumes de dados de objetos como imagens e vídeos",
            "Prover armazenamento persistente em nível de bloco para instâncias EC2",
            "Gerar backups automatizados para bancos de dados relacionais",
            "Distribuir conteúdo globalmente para usuários finais"
        ],
        correctAnswer: "b",
        explanation: "O Amazon EBS é usado para fornecer armazenamento persistente em nível de bloco para instâncias EC2, permitindo que os dados permaneçam disponíveis mesmo após a interrupção da instância. As outras opções descrevem funcionalidades que não estão relacionadas ao EBS.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "12. Qual das seguintes afirmações sobre volumes do Amazon EBS está correta?",
        options: [
            "Um volume EBS pode ser conectado a várias instâncias EC2 ao mesmo tempo em múltiplas",
            "Os volumes EBS são replicados automaticamente dentro de uma única zona de",
            "Um volume EBS pode ser redimensionado automaticamente sem intervenção do usuário",
            "Os volumes EBS só podem ser usados com instâncias spot do EC2"
        ],
        correctAnswer: "b",
        explanation: "Os volumes EBS são projetados para durabilidade e são automaticamente replicados dentro de uma única zona de disponibilidade, garantindo alta disponibilidade dos dados. As outras opções (a, c, d) não são verdadeiras ou não se aplicam ao EBS.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "13. Qual tipo de volume do Amazon EBS seria mais adequado para uma aplicação que requer alta taxa de transferência de dados e alta IOPS (operações de entrada/saída por segundo)?",
        options: [
            "EBS General Purpose SSD (gp3)",
            "EBS Provisioned IOPS SSD (io2)",
            "EBS Throughput Optimized HDD (st1)",
            "EBS Cold HDD (sc1)"
        ],
        correctAnswer: "b",
        explanation: "O EBS Provisioned IOPS SSD (io2) é ideal para aplicações que exigem alta taxa de transferência de dados e alta IOPS, como bancos de dados de missão crítica. As outras opções (a, c, d) não oferecem o mesmo nível de desempenho.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "14. Qual característica do Amazon EBS permite que você crie um ponto de recuperação de seus dados para backup ou replicação?",
        options: [
            "Elastic Volumes",
            "EBS Snapshots",
            "Cross-Region Replication",
            "Amazon S3"
        ],
        correctAnswer: "b",
        explanation: "EBS Snapshots são usados para criar cópias ponto a ponto de volumes EBS, que podem ser usadas para backup, restauração ou replicação. As outras opções não têm a mesma funcionalidade de criar pontos de recuperação.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "15. Se você precisar aumentar a capacidade de armazenamento de um volume EBS sem interromper a instância EC2 em execução, qual recurso do EBS permite essa operação?",
        options: [
            "EBS Snapshots",
            "Elastic Volumes",
            "EBS Multi-Attach",
            "Instance Store"
        ],
        correctAnswer: "b",
        explanation: "O recurso Elastic Volumes do Amazon EBS permite redimensionar volumes, ajustar a performance e alterar tipos de volume sem interromper a instância EC2. As outras opções não permitem redimensionamento de volumes sem interrupção.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "16. Qual das seguintes características é um benefício principal do Amazon S3?",
        options: [
            "Armazenamento de objetos com capacidade limitada por conta",
            "Replicação automática de dados em múltiplas regiões sem custo adicional",
            "Alta durabilidade, com replicação automática de objetos em várias zonas de disponibilidade",
            "Armazenamento em bloco com latência extremamente baixa"
        ],
        correctAnswer: "c",
        explanation: "O Amazon S3 oferece alta durabilidade (99,999999999%) com replicação automática de objetos em várias zonas de disponibilidade, garantindo que os dados estejam seguros e altamente disponíveis. As outras opções não são verdadeiras ou não representam os principais benefícios do S3.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "17. Qual configuração de armazenamento do Amazon S3 seria mais apropriada para dados acessados raramente, mas que precisam estar rapidamente disponíveis quando solicitados?",
        options: [
            "S3 Standard",
            "S3 Intelligent-Tiering",
            "S3 One Zone-IA",
            "S3 Glacier"
        ],
        correctAnswer: "b",
        explanation: "O S3 Intelligent-Tiering automaticamente move os dados entre camadas de acesso com base nos padrões de uso, garantindo custo otimizado e acesso rápido quando necessário. As outras opções não oferecem a mesma combinação de custo-benefício e acesso rápido para dados raramente acessados.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "18. Se você precisar restringir o acesso a objetos armazenados em um bucket do S3 apenas para usuários autenticados na sua conta da AWS, qual recurso você usaria?",
        options: [
            "AWS IAM Policies",
            "S3 Bucket Policies",
            "S3 Transfer Acceleration",
            "S3 Event Notifications"
        ],
        correctAnswer: "b",
        explanation: "As S3 Bucket Policies permitem controlar o acesso aos buckets e objetos, podendo restringir o acesso a usuários específicos ou àqueles autenticados na conta da AWS. As outras opções, embora úteis para gerenciamento de segurança, não são usadas diretamente para restrição de acesso a nível de bucket S3.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "19. Qual é a finalidade do Amazon S3 Transfer Acceleration?",
        options: [
            "Reduzir os custos de transferência de dados entre regiões da AWS",
            "Acelerar uploads de arquivos para o S3 usando pontos de presença distribuídos globalmente",
            "Melhorar a criptografia de dados armazenados em buckets S3",
            "Permitir a replicação automática de dados entre diferentes buckets S3"
        ],
        correctAnswer: "b",
        explanation: "O S3 Transfer Acceleration usa a rede de pontos de presença distribuídos da AWS para acelerar uploads de dados para o S3, especialmente útil para grandes arquivos ou quando os usuários estão geograficamente distantes dos buckets. As outras opções não são o propósito do S3 Transfer Acceleration.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "20. Qual funcionalidade do Amazon S3 permite versionar objetos para manter múltiplas variantes do mesmo arquivo?",
        options: [
            "S3 Object Lock",
            "S3 Bucket Policies",
            "S3 Lifecycle Policies",
            "S3 Versioning"
        ],
        correctAnswer: "d",
        explanation: "O S3 Versioning permite que múltiplas versões de um objeto sejam armazenadas no mesmo bucket, o que é útil para recuperação de versões anteriores ou proteção contra exclusão acidental. As outras opções não são relacionadas ao versionamento de objetos no S3.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "21. Qual dos seguintes tipos de instância do Amazon EC2 é mais adequado para cargas de trabalho que têm requisitos de desempenho previsíveis e estáveis?",
        options: [
            "Instâncias Spot",
            "Instâncias On-Demand",
            "Instâncias Reserved",
            "Instâncias Spot Block"
        ],
        correctAnswer: "c",
        explanation: "As instâncias Reserved do Amazon EC2 são mais adequadas para cargas de trabalho com requisitos de desempenho previsíveis e estáveis, oferecendo um custo reduzido em troca de um compromisso de uso a longo prazo. As outras opções (a, b, d) não oferecem a mesma garantia de preço e desempenho para cargas previsíveis.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "22. Você está gerenciando uma aplicação que precisa escalar automaticamente com base na demanda de tráfego. Qual recurso do Amazon EC2 você deve utilizar para ajustar automaticamente a capacidade de sua aplicação?",
        options: [
            "Elastic Load Balancing",
            "Auto Scaling",
            "Elastic Beanstalk",
            "AWS CloudFormation"
        ],
        correctAnswer: "b",
        explanation: "O Auto Scaling ajusta automaticamente a capacidade de sua aplicação para manter um desempenho constante e minimizar os custos. As outras opções (a, c, d) não são especificamente responsáveis pelo ajuste automático da capacidade com base na demanda.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "23. Qual das seguintes opções descreve corretamente uma característica das instâncias Spot do Amazon EC2?",
        options: [
            "Elas oferecem um custo mais baixo, mas podem ser interrompidas pela AWS com um aviso",
            "Elas são cobradas com base em uma tarifa fixa por hora, independentemente da demanda",
            "Elas são ideais para cargas de trabalho que exigem alta disponibilidade contínua",
            "Elas são projetadas para aplicações que precisam de tempo de execução garantido"
        ],
        correctAnswer: "a",
        explanation: "As instâncias Spot são geralmente mais baratas que as On-Demand, mas podem ser interrompidas pela AWS se a capacidade for necessária para outras instâncias. Isso as torna ideais para workloads que podem tolerar interrupções. As outras opções (b, c, d) não descrevem corretamente as instâncias Spot.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "24. Qual recurso do Amazon EC2 permite que você execute instâncias em hardware físico dedicado para atender aos requisitos de conformidade ou regulatórios?",
        options: [
            "Instâncias Spot",
            "Instâncias On-Demand",
            "Instâncias Reserved",
            "Instâncias Dedicated"
        ],
        correctAnswer: "d",
        explanation: "As instâncias Dedicated do Amazon EC2 são executadas em hardware físico dedicado a um único cliente, atendendo a requisitos de conformidade ou regulatórios específicos. As outras opções (a, b, c) não oferecem isolamento físico exclusivo.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "25. Se você precisar alterar o tipo de uma instância do Amazon EC2 (por exemplo, de t3.medium para m5.large), qual dos seguintes passos você deve seguir?",
        options: [
            "Alterar o tipo de instância enquanto ela estiver em execução",
            "Criar uma nova instância do tipo desejado e migrar os dados manualmente",
            "Parar a instância, alterar o tipo e reiniciar a instância",
            "Não é possível alterar o tipo de uma instância após a criação"
        ],
        correctAnswer: "c",
        explanation: "Para alterar o tipo de uma instância EC2, você precisa parar a instância, alterar o tipo desejado e, em seguida, reiniciar a instância. As outras opções (a, b, d) não são viáveis ou corretas para realizar a mudança do tipo de instância.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "26. Qual dos seguintes componentes faz parte de uma Amazon VPC?",
        options: [
            "Regiões",
            "Zonas de Disponibilidade",
            "Sub-redes",
            "Grupos de segurança"
        ],
        correctAnswer: "c",
        explanation: "As sub-redes são uma parte fundamental da estrutura de uma VPC, dividindo o espaço de endereçamento IP dentro da VPC. Regiões e Zonas de Disponibilidade são conceitos mais amplos e não são específicos da VPC, enquanto Grupos de Segurança são usados para controlar o tráfego, mas não são componentes estruturais da VPC.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "27. Qual dos seguintes recursos do Amazon VPC permite que instâncias dentro de uma VPC se comuniquem com a internet?",
        options: [
            "Internet Gateway",
            "NAT Gateway",
            "VPC Peering",
            "Sub-rede privada"
        ],
        correctAnswer: "a",
        explanation: "Um Internet Gateway é necessário para permitir que instâncias dentro de uma VPC se comuniquem com a internet. NAT Gateway é usado para permitir que instâncias em sub-redes privadas iniciem conexões com a internet, mas não para receber tráfego da internet. VPC Peering e Sub-rede privada não se aplicam a conexões diretas com a internet.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "28. Qual recurso do Amazon VPC permite que você configure rotas entre duas VPCs para que possam se comunicar diretamente entre si?",
        options: [
            "NAT Gateway",
            "Internet Gateway",
            "VPC Peering",
            "AWS Direct Connect"
        ],
        correctAnswer: "c",
        explanation: "O VPC Peering permite configurar rotas para que duas VPCs possam se comunicar diretamente, facilitando a troca de dados entre elas. As outras opções (a, b, d) não estabelecem comunicação direta entre VPCs.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "29. Qual dos seguintes é um uso apropriado para uma sub-rede privada dentro de uma VPC?",
        options: [
            "Hospedar instâncias EC2 que precisam acessar diretamente a internet",
            "Armazenar dados sensíveis que não devem ser acessíveis publicamente",
            "Criar um ambiente de desenvolvimento para testes públicos",
            "Acelerar o tráfego de rede usando o Amazon CloudFront"
        ],
        correctAnswer: "b",
        explanation: "Sub-redes privadas são projetadas para hospedar recursos que não precisam de acesso direto à internet, como bancos de dados ou servidores internos. As outras opções envolvem acesso público, o que não é adequado para sub-redes privadas.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "30. Como o Amazon VPC permite que você controle o tráfego de entrada e saída de uma instância EC2?",
        options: [
            "Usando Grupos de Segurança e Listas de Controle de Acesso de Rede (NACLs)",
            "Usando VPC Peering e Internet Gateway",
            "Usando Sub-redes públicas e privadas",
            "Usando AWS Shield e AWS WAF"
        ],
        correctAnswer: "a",
        explanation: "Grupos de Segurança e NACLs são as principais ferramentas dentro de uma VPC para controlar o tráfego de entrada e saída de instâncias EC2, oferecendo diferentes níveis de controle e segurança. As outras opções (b, c, d) não são diretamente responsáveis pelo controle de tráfego nas instâncias.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "31. Qual recurso do Amazon VPC permite que instâncias em uma sub-rede privada acessem a internet sem serem diretamente acessíveis pela internet?",
        options: [
            "NAT Gateway",
            "Internet Gateway",
            "VPC Endpoint",
            "VPC Peering"
        ],
        correctAnswer: "a",
        explanation: "O NAT Gateway permite que instâncias em sub-redes privadas acessem a internet para atualizações ou outras comunicações externas, sem serem diretamente acessíveis pela internet. O Internet Gateway é usado para sub-redes públicas, e as outras opções (c, d) não têm essa função.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "32. Qual dos seguintes componentes do Amazon VPC é usado para definir rotas de tráfego de rede dentro de uma VPC?", // Corrigido número 31 para 32
        options: [
            "Sub-rede",
            "Grupo de Segurança",
            "Tabela de Roteamento",
            "NACL (Network Access Control List)"
        ],
        correctAnswer: "c",
        explanation: "A Tabela de Roteamento (Route Table) é usada para definir regras (rotas) que determinam para onde o tráfego de rede é direcionado dentro de uma VPC."
    },
    {
        category: "PERGUNTAS PAULO",
        question: "33. Você deseja conectar sua rede local (on-premises) a uma VPC da AWS para criar uma extensão da sua rede. Qual recurso da AWS permite essa conectividade?",
        options: [
            "VPC Peering",
            "AWS Direct Connect",
            "NAT Gateway",
            "VPC Endpoint"
        ],
        correctAnswer: "b",
        explanation: "O AWS Direct Connect permite uma conexão dedicada e privada entre sua rede local e a VPC da AWS, criando uma extensão direta da sua rede. O VPC Peering, NAT Gateway e VPC Endpoint não são usados para conectar redes on-premises à VPC.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "34. Qual opção de conectividade da VPC permite que você se conecte a serviços da AWS como o S3 e o DynamoDB sem passar pela internet pública?",
        options: [
            "VPC Peering",
            "NAT Gateway",
            "VPC Endpoint",
            "VPN Gateway"
        ],
        correctAnswer: "c",
        explanation: "O VPC Endpoint permite conectar-se a serviços da AWS, como S3 e DynamoDB, sem passar pela internet pública, utilizando uma conexão privada e segura dentro da VPC. As outras opções não oferecem essa funcionalidade específica.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "35. Se você precisar definir regras de tráfego que sejam aplicadas a um grupo específico de instâncias EC2 dentro de uma VPC, qual recurso você deve usar?",
        options: [
            "NACL (Network Access Control List)",
            "Tabela de Roteamento",
            "Sub-rede",
            "Grupo de Segurança"
        ],
        correctAnswer: "d",
        explanation: "O Grupo de Segurança é usado para definir regras de tráfego de entrada e saída que são aplicadas a instâncias EC2 dentro de uma VPC. As NACLs também controlam o tráfego, mas são aplicadas ao nível da sub-rede, não a grupos específicos de instâncias.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "36. Qual estratégia de migração para a nuvem é conhecida como \"lift-and-shift\", onde a aplicação é movida para a nuvem sem modificações significativas na sua arquitetura?",
        options: [
            "Rehost",
            "Replatform",
            "Refactor",
            "Repurchase"
        ],
        correctAnswer: "a",
        explanation: "Rehost, também conhecido como \"lift-and-shift\", envolve mover a aplicação para a nuvem sem alterações significativas em sua arquitetura. As outras opções envolvem modificações (b, c) ou mudanças de modelo (d).",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "37. Qual dos “5 R” envolve modificar levemente a aplicação para otimizar seu desempenho na nuvem sem uma reescrita completa?",
        options: [
            "Retire",
            "Rehost",
            "Replatform",
            "Refactor"
        ],
        correctAnswer: "c",
        explanation: "Replatform implica fazer pequenas modificações para otimizar a aplicação na nuvem sem uma reescrita completa, diferentemente de Refactor (reescrita total) ou Rehost (sem modificações).",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "38. Se uma organização decide substituir sua aplicação atual por uma solução SaaS (Software as a Service) equivalente, qual estratégia de migração ela está adotando?",
        options: [
            "Rehost",
            "Refactor",
            "Repurchase",
            "Retain"
        ],
        correctAnswer: "c",
        explanation: "Repurchase envolve substituir a aplicação atual por uma solução SaaS equivalente, como mudar de um CRM local para um CRM baseado na nuvem, como Salesforce.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "39. Qual dos “5 R” deve ser considerado quando uma aplicação não é mais necessária e pode ser descontinuada?",
        options: [
            "Rehost",
            "Refactor",
            "Retire",
            "Repurchase"
        ],
        correctAnswer: "c",
        explanation: "Retire é aplicado quando uma aplicação ou serviço não é mais necessário e pode ser descontinuado, economizando custos e simplificando o portfólio de aplicações.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "40. Qual estratégia de migração envolve uma reescrita completa ou a mudança substancial da arquitetura da aplicação para aproveitar ao máximo os serviços nativos da nuvem?",
        options: [
            "Rehost",
            "Replatform",
            "Refactor",
            "Retain"
        ],
        correctAnswer: "c",
        explanation: "Refactor envolve uma reescrita significativa ou mudança da arquitetura da aplicação para maximizar os benefícios dos serviços nativos da nuvem, como alta disponibilidade, escalabilidade e automação.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "41. Quais estratégias de migração para a nuvem envolvem fazer alguma forma de modificação na aplicação ou arquitetura antes de mover para a nuvem?",
        options: [ "Rehost", "Replatform", "Refactor", "Retire" ],
        correctAnswer: ["b", "c"],
        explanation: "Replatform envolve pequenas modificações para otimizar a aplicação na nuvem, enquanto Refactor implica uma reescrita ou re-arquitetura significativa. Ambas estratégias envolvem modificações.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "42. Quais estratégias dos “5 R” são mais indicadas quando a empresa deseja continuar usando uma aplicação por um longo prazo, mas não deseja realizar uma reescrita completa?",
        options: [ "Repurchase", "Replatform", "Refactor", "Rehost" ],
        correctAnswer: ["b", "d"],
        explanation: "Replatform faz pequenas mudanças para otimização, enquanto Rehost (“lift-and-shift”) move a aplicação para a nuvem sem alterações significativas, mantendo sua usabilidade a longo prazo sem uma reescrita completa.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "43. Quais estratégias são adotadas quando uma organização deseja reduzir sua dependência de hardware e infraestrutura legada?",
        options: [ "Rehost", "Retire", "Repurchase", "Refactor" ],
        correctAnswer: ["c", "d"],
        explanation: "Repurchase envolve a substituição da aplicação legada por uma solução SaaS, reduzindo a dependência de infraestrutura física. Refactor moderniza a aplicação para operar eficientemente na nuvem, também reduzindo a dependência de hardware antigo.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "44. Se uma organização decide que deseja manter uma aplicação em sua forma atual, sem fazer alterações significativas, mas também deseja retirar aplicações obsoletas do seu portfólio, quais estratégias ela está adotando?",
        options: [ "Rehost", "Retire", "Repurchase", "Retain" ],
        correctAnswer: ["a", "b"],
        explanation: "Rehost move a aplicação para a nuvem sem mudanças significativas (mantendo-a), enquanto Retire remove aplicações que não são mais necessárias.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "45. Quais estratégias dos “5 R” podem ser mais adequadas para aplicações que têm baixo uso ou estão próximas do final de seu ciclo de vida?",
        options: [ "Replatform", "Retain", "Refactor", "Retire" ],
        correctAnswer: ["b", "d"],
        explanation: "Retain (Manter) é usado para aplicações que ainda são necessárias, mas não valem o investimento de migração. Retire (Aposentar) é usado para descontinuar aplicações no fim de seu ciclo de vida.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "46. Qual dos seguintes serviços AWS permite o envio de notificações push para dispositivos móveis?",
        options: [ "Amazon SES", "Amazon SNS", "AWS Lambda", "Amazon SQS" ],
        correctAnswer: "b",
        explanation: "O Amazon SNS (Simple Notification Service) é usado para enviar notificações push para dispositivos móveis, além de outras funcionalidades de notificação. O SES é usado para e-mails, o Lambda executa código, e o SQS é uma fila de mensagens.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "47. Qual serviço AWS permite gerenciar certificados SSL/TLS para proteger aplicativos e sites?",
        options: [ "AWS Key Management Service (KMS)", "AWS Certificate Manager (ACM)", "AWS Shield", "AWS Secrets Manager" ],
        correctAnswer: "b",
        explanation: "O AWS ACM facilita o provisionamento, gerenciamento e implantação de certificados SSL/TLS para proteger sites e aplicativos. KMS é para gerenciamento de chaves de criptografia, Shield é para proteção DDoS, e Secrets Manager é para armazenar segredos.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "48. Qual das opções a seguir oferece uma maneira gerenciada de executar contêineres Docker na AWS sem a necessidade de gerenciar a infraestrutura subjacente?",
        options: [ "Amazon EKS", "Amazon ECS", "AWS Fargate", "AWS Lambda" ],
        correctAnswer: "c",
        explanation: "AWS Fargate é um mecanismo serverless para contêineres Docker, gerenciando a infraestrutura subjacente automaticamente. EKS e ECS são usados para contêineres, mas requerem a configuração da infraestrutura subjacente.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "49. Ao projetar uma solução de dados que requer análise em tempo real e respostas em milissegundos, qual serviço AWS seria mais adequado?",
        options: [ "Amazon Athena", "Amazon Kinesis Data Streams", "Amazon S3 Glacier", "AWS Glue" ],
        correctAnswer: "b",
        explanation: "O Amazon Kinesis Data Streams é ideal para análises em tempo real com resposta em milissegundos. Athena é para consultas SQL em S3, Glacier é para armazenamento de longo prazo, e Glue é para ETL.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "50. Qual serviço AWS é ideal para construir uma arquitetura de armazenamento de objetos que requer alta durabilidade e disponibilidade com custo reduzido para dados acessados com frequência?",
        options: [ "Amazon S3 Glacier Deep Archive", "Amazon S3 Standard", "Amazon S3 One Zone-IA", "Amazon EFS" ],
        correctAnswer: "b",
        explanation: "Amazon S3 Standard oferece alta durabilidade e disponibilidade a um custo competitivo para dados acessados com frequência. Glacier Deep Archive e One Zone-IA são para acessos menos frequentes e EFS é para armazenamento de arquivos.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "51. Qual das seguintes estratégias da AWS oferece um método automatizado para identificar e priorizar ameaças de segurança em sua conta da AWS?",
        options: [ "AWS Inspector", "Amazon GuardDuty", "AWS Trusted Advisor", "AWS WAF" ],
        correctAnswer: "b",
        explanation: "GuardDuty oferece monitoramento contínuo de segurança com detecção de ameaças. AWS Inspector é para inspeções de segurança, Trusted Advisor para recomendações gerais, e WAF para proteção de aplicativos web.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "52. Qual serviço AWS permite a execução de código em resposta a eventos sem a necessidade de provisionar ou gerenciar servidores?",
        options: [ "AWS Lambda", "AWS CloudFormation", "AWS EC2", "AWS Step Functions" ],
        correctAnswer: "a",
        explanation: "AWS Lambda permite a execução de código em resposta a eventos sem precisar gerenciar servidores. CloudFormation é para modelagem de infraestrutura, EC2 é para servidores gerenciados, e Step Functions é para orquestração de processos.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "53. Para criar um ambiente híbrido entre seu data center local e a AWS com uma conexão dedicada, segura e de alta largura de banda, qual serviço AWS você deve usar?",
        options: [ "AWS Direct Connect", "AWS VPN", "Amazon CloudFront", "AWS Global Accelerator" ],
        correctAnswer: "a",
        explanation: "AWS Direct Connect permite uma conexão dedicada, segura e de alta largura de banda entre data centers locais e a AWS. VPN é uma opção segura, mas não dedicada. CloudFront é para distribuição de conteúdo, e Global Accelerator é para otimização de rede.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "54. Qual serviço AWS é melhor utilizado para fazer backup automatizado e centralizado de dados de vários serviços AWS, incluindo Amazon RDS e Amazon EFS?",
        options: [ "Amazon S3 Glacier", "AWS Backup", "AWS Storage Gateway", "AWS DataSync" ],
        correctAnswer: "b",
        explanation: "AWS Backup oferece backup automatizado e centralizado para vários serviços AWS. S3 Glacier é para arquivamento, Storage Gateway é para armazenamento híbrido, e DataSync é para migração de dados.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "55. Se você precisar executar scripts de automação baseados em eventos e também orquestrar processos complexos em diferentes serviços AWS, qual serviço AWS seria mais apropriado?",
        options: [ "AWS Step Functions", "AWS CloudFormation", "AWS Lambda", "Amazon CloudWatch" ],
        correctAnswer: "a",
        explanation: "AWS Step Functions orquestra processos complexos e permite a execução de scripts de automação baseados em eventos. Lambda executa código, CloudFormation é para infraestrutura e CloudWatch para monitoramento.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "56. Quais são os benefícios de usar o AWS CloudFront para entrega de conteúdo?",
        options: [ "Melhor latência para os usuários finais", "Distribuição de carga de trabalho entre múltiplas regiões da AWS", "Redução de custos ao minimizar a transferência de dados", "Proteção de DDoS e controle de acesso" ],
        correctAnswer: ["a", "c"],
        explanation: "AWS CloudFront melhora a latência de entrega de conteúdo usando pontos de presença distribuídos globalmente e reduz custos ao minimizar a transferência de dados. As outras opções podem ser características de outros serviços.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "57. Qual serviço AWS você deve usar para configurar e gerenciar bancos de dados relacionais com suporte para vários mecanismos de banco de dados, como MySQL, PostgreSQL e SQL Server?",
        options: [ "Amazon DynamoDB", "Amazon RDS", "Amazon Redshift", "AWS Glue" ],
        correctAnswer: "b",
        explanation: "Amazon RDS é um serviço gerenciado para configurar, operar e escalar bancos de dados relacionais na nuvem com suporte para múltiplos mecanismos de banco de dados, como MySQL, PostgreSQL e SQL Server. As outras opções não são serviços gerenciados para bancos de dados relacionais.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "58. Para monitorar o uso e a cobrança de recursos da AWS em sua conta, qual serviço AWS oferece painéis e relatórios detalhados sobre custos?",
        options: [ "AWS CloudTrail", "AWS Cost Explorer", "AWS CloudWatch", "AWS Config" ],
        correctAnswer: "b",
        explanation: "AWS Cost Explorer oferece painéis e relatórios detalhados para monitoramento de uso e custos na AWS. CloudTrail é para auditoria, CloudWatch é para monitoramento de desempenho e Config é para conformidade de recursos.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "59. Qual serviço AWS permite armazenar objetos de dados, como imagens e vídeos, em um sistema de armazenamento altamente durável e disponível?",
        options: [ "Amazon EBS", "Amazon S3", "Amazon RDS", "AWS Backup" ],
        correctAnswer: "b",
        explanation: "Amazon S3 é ideal para armazenar objetos como imagens e vídeos, oferecendo alta durabilidade e disponibilidade. EBS é para armazenamento em bloco, RDS é para bancos de dados relacionais e AWS Backup é para backups.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "60. Quais serviços da AWS podem ser usados juntos para criar uma aplicação sem servidor (serverless)?",
        options: [ "AWS Lambda e Amazon EC2", "AWS Lambda e Amazon S3", "AWS CloudFormation e AWS Direct Connect", "AWS Glue e Amazon Redshift" ],
        correctAnswer: "b",
        explanation: "AWS Lambda e Amazon S3 são serviços usados frequentemente em arquiteturas serverless; Lambda para execução de código sem servidor e S3 para armazenamento de dados estáticos. As outras combinações não são tipicamente usadas juntas para serverless.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "61. Para proteger aplicações web de ataques comuns, como SQL injection e Cross-Site Scripting (XSS), qual serviço AWS é ideal?",
        options: [ "AWS WAF", "AWS Shield", "AWS GuardDuty", "AWS Trusted Advisor" ],
        correctAnswer: "a",
        explanation: "AWS WAF protege aplicações web contra ataques comuns como SQL injection e XSS. Shield é para proteção contra DDoS, GuardDuty é para detecção de ameaças e Trusted Advisor é para recomendações de boas práticas.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "62. Qual serviço da AWS permite que você crie e gerencie uma rede privada virtual na nuvem?",
        options: [ "Amazon CloudFront", "AWS VPN", "Amazon VPC", "AWS Direct Connect" ],
        correctAnswer: "c",
        explanation: "Amazon VPC permite a criação e gerenciamento de uma rede privada virtual na nuvem. AWS VPN é para conectividade segura com redes locais, CloudFront é para distribuição de conteúdo e Direct Connect é para conexões dedicadas.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "63. Qual serviço AWS pode ser usado para converter grandes volumes de dados não estruturados em um formato analisável para fins de relatórios e análise?",
        options: [ "AWS Glue", "Amazon QuickSight", "Amazon Athena", "AWS DataSync" ],
        correctAnswer: "a",
        explanation: "AWS Glue é um serviço de ETL (Extração, Transformação e Carga) usado para preparar dados não estruturados em um formato analisável. QuickSight é para visualização, Athena para consultas SQL em S3 e DataSync é para transferência de dados.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "64. Quais serviços da AWS permitem o armazenamento em cache de conteúdo frequentemente acessado para melhorar a performance de leitura de dados?",
        options: [ "Amazon ElastiCache e AWS CloudFront", "Amazon S3 e AWS DataSync", "Amazon EC2 e AWS Direct Connect", "AWS Glue e Amazon S3" ],
        correctAnswer: "a",
        explanation: "ElastiCache é usado para armazenamento em cache de dados de aplicativos, e CloudFront para cache de conteúdo distribuído. As outras opções não são utilizadas para armazenamento em cache.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "65. Qual serviço AWS permite implantar e gerenciar contêineres em clusters com suporte para Kubernetes?",
        options: [ "AWS Lambda", "Amazon ECS", "Amazon EKS", "AWS Fargate" ],
        correctAnswer: "c",
        explanation: "Amazon EKS é um serviço gerenciado para Kubernetes que permite implantar, gerenciar e escalar contêineres em clusters na AWS. ECS é para gerenciamento de contêineres, mas não suporta Kubernetes nativamente, enquanto Lambda e Fargate são serviços serverless que não gerenciam Kubernetes diretamente.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "66. Quais serviços AWS permitem a movimentação de dados entre seu data center local e a AWS?",
        options: [ "AWS Direct Connect e AWS VPN", "AWS Snowball e AWS Glue", "AWS DataSync e AWS Snowball", "Amazon S3 e AWS CloudFront" ],
        correctAnswer: ["a", "c"],
        explanation: "AWS Direct Connect e VPN fornecem conexões seguras para transferência de dados em tempo real, enquanto AWS DataSync e Snowball são usados para transferência de dados offline ou em grandes volumes.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "67. Para implementar uma política de controle de acesso baseada em IP para seus buckets do S3, quais recursos você pode usar?",
        options: [ "AWS WAF", "S3 Bucket Policies", "AWS Shield", "IAM Roles" ],
        correctAnswer: ["b", "d"],
        explanation: "S3 Bucket Policies podem ser usadas para definir regras de acesso baseadas em IP diretamente nos buckets S3, enquanto IAM Roles controlam o acesso com permissões granulares.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "68. Qual dos serviços a seguir permite a execução de scripts e automação de comandos em instâncias do EC2?",
        options: [ "AWS Systems Manager", "AWS CloudTrail", "AWS CloudFormation", "AWS Trusted Advisor" ],
        correctAnswer: "a",
        explanation: "AWS Systems Manager permite executar comandos, scripts e automação em instâncias EC2 para gerenciamento remoto. As outras opções não têm essa função.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "69. Quais são os benefícios principais do Amazon Aurora em comparação com bancos de dados relacionais tradicionais?",
        options: [ "Maior durabilidade e alta disponibilidade", "Otimização de custos e fácil escalabilidade", "Funcionalidades serverless e de data lake", "Suporte para Big Data e análise em tempo real" ],
        correctAnswer: ["a", "b"],
        explanation: "Amazon Aurora é otimizado para performance, alta durabilidade e disponibilidade, e oferece custos reduzidos em comparação com bancos de dados tradicionais.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "70. Qual serviço AWS permite o envio de mensagens entre componentes de um sistema distribuído com latência baixa e entrega garantida?",
        options: [ "Amazon SNS", "Amazon SQS", "Amazon MQ", "AWS Step Functions" ],
        correctAnswer: "b",
        explanation: "Amazon SQS oferece mensagens assíncronas, de baixa latência e entrega garantida entre componentes de um sistema distribuído. SNS é para notificação, MQ é para mensagens orientadas por middleware, e Step Functions é para orquestração.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "71. Para proteger seu ambiente AWS contra atividades maliciosas internas, como detecção de comportamentos anômalos e uso não autorizado, quais serviços AWS você deve considerar?",
        options: [ "AWS Shield e AWS WAF", "Amazon GuardDuty e AWS CloudTrail", "AWS Config e AWS Trusted Advisor", "AWS Glue e AWS Step Functions" ],
        correctAnswer: "b",
        explanation: "GuardDuty detecta atividades maliciosas ou anômalas, e CloudTrail registra atividades de gerenciamento para auditoria de segurança. Shield e WAF são para proteção contra ataques externos.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "72. Qual das seguintes opções permite a implantação de aplicações na AWS com balanceamento de carga automático e escalabilidade horizontal?",
        options: [ "AWS Auto Scaling", "Amazon EC2 Auto Scaling", "AWS Elastic Beanstalk", "AWS Lambda" ],
        correctAnswer: "c",
        explanation: "AWS Elastic Beanstalk facilita a implantação e gerenciamento de aplicações com balanceamento de carga automático e escalabilidade. Auto Scaling é uma funcionalidade, e Lambda é serverless sem suporte direto para aplicações complexas com estado.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "73. Se uma empresa deseja executar suas aplicações de banco de dados no modo serverless, pagando apenas pelo tempo de execução efetivo e sem gerenciar a infraestrutura, qual serviço AWS ela deve usar?",
        options: [ "Amazon RDS", "Amazon Aurora Serverless", "Amazon Redshift", "AWS Glue" ],
        correctAnswer: "b",
        explanation: "Amazon Aurora Serverless permite executar bancos de dados em modo serverless, pagando apenas pelo tempo de execução e sem gerenciamento de infraestrutura. RDS requer gerenciamento de instâncias.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "74. Qual serviço da AWS ajuda a analisar logs de auditoria para atividades de gerenciamento de conta e conformidade?",
        options: [ "AWS CloudWatch", "AWS CloudTrail", "AWS Lambda", "AWS Config" ],
        correctAnswer: "b",
        explanation: "AWS CloudTrail fornece logs de auditoria para atividades de gerenciamento de conta e conformidade. CloudWatch é para monitoramento de métricas e logs de desempenho, Lambda para execução de código e Config para conformidade de recursos.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "75. Para realizar migrações em larga escala de servidores e bancos de dados de um data center on-premises para a AWS, qual serviço AWS é mais adequado?",
        options: [ "AWS Database Migration Service (DMS)", "AWS Snowmobile", "AWS Server Migration Service (SMS)", "AWS Storage Gateway" ],
        correctAnswer: ["a", "c"],
        explanation: "DMS é ideal para migrações de bancos de dados, enquanto SMS facilita migrações de servidores de data centers on-premises para a AWS. Snowmobile é para transferência física de dados em larga escala, e Storage Gateway é para armazenamento híbrido.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "76. Qual dos pilares do AWS Well-Architected Framework se concentra na capacidade de um sistema se recuperar de falhas de infraestrutura ou de serviço?",
        options: [ "Segurança", "Confiabilidade", "Eficiência de Desempenho", "Otimização de Custos" ],
        correctAnswer: "b",
        explanation: "O pilar de Confiabilidade se concentra na capacidade de um sistema de se recuperar de falhas de infraestrutura ou de serviço, garantindo disponibilidade e desempenho.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "77. No AWS Cloud Adoption Framework (CAF), qual pilar se concentra na definição de responsabilidades e gerenciamento de riscos de segurança?",
        options: [ "Operações", "Pessoas", "Segurança", "Governança" ],
        correctAnswer: "c",
        explanation: "O pilar de Segurança do AWS CAF se concentra na definição de responsabilidades de segurança e gerenciamento de riscos.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "78. Quais estratégias de migração (5 R) envolvem a modificação do código-fonte da aplicação para aproveitar melhor os recursos nativos da nuvem?",
        options: [ "Rehost e Repurchase", "Refactor e Replatform", "Replatform e Rehost", "Refactor e Repurchase" ],
        correctAnswer: "b",
        explanation: "Refactor envolve a reescrita do código para aproveitar os recursos da nuvem, e Replatform implica em modificações leves para otimizar a aplicação para a nuvem.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "79. No AWS Well-Architected Framework, qual pilar se refere ao uso eficiente de recursos computacionais para atender aos requisitos de sistema, mantendo o custo ao mínimo?",
        options: [ "Excelência Operacional", "Segurança", "Eficiência de Desempenho", "Otimização de Custos" ],
        correctAnswer: "d",
        explanation: "O pilar de Otimização de Custos se concentra em usar os recursos de maneira eficiente, reduzindo os custos enquanto atende aos requisitos do sistema.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "80. Qual estratégia de migração (5 R) deve ser utilizada quando uma aplicação legada é substituída por uma solução SaaS (Software as a Service)?",
        options: [ "Rehost", "Refactor", "Repurchase", "Retain" ],
        correctAnswer: "c",
        explanation: "Repurchase envolve substituir uma aplicação legada por uma solução SaaS, abandonando o software antigo.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "81. No AWS Cloud Adoption Framework (CAF), qual pilar se foca em alinhar as operações de TI às necessidades do negócio e melhorar continuamente os processos operacionais?",
        options: [ "Operações", "Governança", "Plataforma", "Segurança" ],
        correctAnswer: "a",
        explanation: "O pilar de Operações do AWS CAF foca em alinhar as operações de TI com as necessidades de negócio e melhorar continuamente os processos.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "82. Quais pilares do AWS Well-Architected Framework ajudam a proteger dados e sistemas ao implementar controles de segurança em cada camada da arquitetura?",
        options: [ "Segurança e Confiabilidade", "Segurança e Otimização de Custos", "Segurança e Eficiência de Desempenho", "Confiabilidade e Excelência Operacional" ],
        correctAnswer: "a",
        explanation: "O pilar de Segurança implementa controles de segurança em cada camada da arquitetura, enquanto Confiabilidade garante que o sistema se recupere de falhas.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "83. Se sua empresa deseja mover rapidamente aplicações para a nuvem sem alterar sua arquitetura, qual estratégia dos “5 R” é a mais apropriada?",
        options: [ "Rehost", "Refactor", "Replatform", "Retire" ],
        correctAnswer: "a",
        explanation: "Rehost, ou \"lift-and-shift\", envolve mover aplicações para a nuvem sem alterações arquiteturais significativas, ideal para uma migração rápida.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "84. No contexto do AWS Cloud Adoption Framework, qual pilar é fundamental para garantir que as equipes da organização tenham as habilidades necessárias para operar e suportar a infraestrutura na nuvem?",
        options: [ "Pessoas", "Governança", "Segurança", "Plataforma" ],
        correctAnswer: "a",
        explanation: "O pilar de Pessoas do AWS CAF é fundamental para garantir que as equipes tenham as habilidades e conhecimentos necessários para operar na nuvem.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "85. No AWS Well-Architected Framework, qual pilar inclui práticas como gerenciamento de incidentes, automação de tarefas operacionais e monitoramento contínuo para melhorar o funcionamento do sistema?",
        options: [ "Excelência Operacional", "Segurança", "Confiabilidade", "Otimização de Custos" ],
        correctAnswer: "a",
        explanation: "O pilar de Excelência Operacional inclui práticas de gerenciamento de incidentes, automação de operações e monitoramento contínuo para melhorar a eficiência do sistema.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "86. Qual serviço de banco de dados da AWS é um banco de dados NoSQL que oferece alta disponibilidade e baixa latência para leituras e gravações?",
        options: [ "Amazon RDS", "Amazon Redshift", "Amazon DynamoDB", "Amazon Aurora" ],
        correctAnswer: "c",
        explanation: "Amazon DynamoDB é um banco de dados NoSQL que oferece alta disponibilidade e baixa latência para operações de leitura e gravação.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "87. Qual banco de dados gerenciado pela AWS é projetado especificamente para data warehousing e análises complexas em grandes volumes de dados?",
        options: [ "Amazon RDS", "Amazon Redshift", "Amazon DynamoDB", "Amazon ElastiCache" ],
        correctAnswer: "b",
        explanation: "Amazon Redshift é um data warehouse gerenciado, projetado para análises complexas em grandes volumes de dados.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "88. Qual serviço de banco de dados da AWS suporta a execução de transações ACID e é compatível com MySQL e PostgreSQL, oferecendo alta performance e escalabilidade?",
        options: [ "Amazon RDS", "Amazon Aurora", "Amazon Redshift", "Amazon Neptune" ],
        correctAnswer: "b",
        explanation: "Amazon Aurora é compatível com MySQL e PostgreSQL, suporta transações ACID e é conhecido por sua alta performance e escalabilidade.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "89. Para uma aplicação que requer armazenamento de dados em grafos para consulta de relacionamentos complexos, qual banco de dados da AWS é mais adequado?",
        options: [ "Amazon Redshift", "Amazon Neptune", "Amazon DynamoDB", "Amazon RDS" ],
        correctAnswer: "b",
        explanation: "Amazon Neptune é um banco de dados de grafos gerenciado, ideal para armazenamento de dados que exigem consulta de relacionamentos complexos.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "90. Qual serviço de banco de dados da AWS é ideal para aplicações que precisam de um cache distribuído na memória para melhorar a latência de leitura e gravação?",
        options: [ "Amazon Redshift", "Amazon DynamoDB", "Amazon ElastiCache", "Amazon Neptune" ],
        correctAnswer: "c",
        explanation: "Amazon ElastiCache oferece cache na memória, como Redis ou Memcached, para melhorar a latência de leitura e gravação.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "91. Qual dos seguintes serviços AWS oferece um banco de dados orientado a documentos, projetado para armazenar, consultar e indexar documentos JSON?",
        options: [ "Amazon DynamoDB", "Amazon ElastiCache", "Amazon DocumentDB", "Amazon Redshift" ],
        correctAnswer: "c",
        explanation: "Amazon DocumentDB é um banco de dados orientado a documentos, compatível com MongoDB, projetado para trabalhar com documentos JSON.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "92. Para uma aplicação que requer um banco de dados altamente escalável, com alta disponibilidade global, e que suporte replicação automática entre regiões, qual banco de dados da AWS você deve usar?",
        options: [ "Amazon Aurora Global Database", "Amazon RDS", "Amazon DynamoDB Global Tables", "Amazon Redshift" ],
        correctAnswer: ["a", "c"],
        explanation: "Ambos os serviços oferecem alta disponibilidade global com replicação automática entre regiões.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "93. Qual serviço de banco de dados gerenciado pela AWS oferece suporte a múltiplos mecanismos de banco de dados, como MySQL, PostgreSQL, Oracle e SQL Server?",
        options: [ "Amazon Redshift", "Amazon RDS", "Amazon DynamoDB", "Amazon ElastiCache" ],
        correctAnswer: "b",
        explanation: "Amazon RDS é um serviço de banco de dados relacional gerenciado que suporta múltiplos mecanismos de banco de dados.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "94. Qual serviço AWS é recomendado para executar consultas SQL interativas diretamente em dados armazenados no Amazon S3?",
        options: [ "Amazon Athena", "Amazon Aurora", "Amazon Redshift Spectrum", "Amazon Neptune" ],
        correctAnswer: ["a", "c"],
        explanation: "Ambos os serviços permitem executar consultas SQL diretamente em dados armazenados no Amazon S3.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "95. Para migração de banco de dados com mínima interrupção e para replicação contínua entre bancos de dados heterogêneos, qual serviço AWS é mais indicado?",
        options: [ "AWS DataSync", "AWS Database Migration Service (DMS)", "Amazon RDS", "AWS Glue" ],
        correctAnswer: "b",
        explanation: "O AWS DMS é projetado para migração de banco de dados com mínima interrupção e para replicação contínua entre diferentes tipos de bancos de dados.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "96. Qual serviço AWS fornece monitoramento contínuo para detecção de ameaças e proteção contra atividades maliciosas em sua conta AWS?",
        options: [ "AWS WAF", "AWS Shield", "Amazon GuardDuty", "AWS Config" ],
        correctAnswer: "c",
        explanation: "Amazon GuardDuty fornece monitoramento contínuo para detecção de ameaças e proteção contra atividades maliciosas em sua conta AWS.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "97. Qual dos seguintes serviços AWS é projetado para gerenciar segredos, como credenciais de banco de dados e chaves de API, de forma segura?",
        options: [ "AWS KMS", "AWS Secrets Manager", "AWS Shield", "AWS Identity and Access Management (IAM)" ],
        correctAnswer: "b",
        explanation: "AWS Secrets Manager é projetado para gerenciar segredos, como credenciais e chaves de API, de forma segura.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "98. Quais serviços AWS ajudam a proteger contra ataques de negação de serviço distribuídos (DDoS) em suas aplicações web?",
        options: [ "AWS WAF e AWS Shield", "AWS CloudTrail e AWS Config", "AWS Trusted Advisor e AWS Inspector", "Amazon GuardDuty e AWS Security Hub" ],
        correctAnswer: "a",
        explanation: "AWS WAF (Web Application Firewall) protege contra ataques comuns de aplicativos web, enquanto AWS Shield protege contra ataques DDoS.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "99. Qual serviço AWS permite gerenciar o controle de acesso de forma centralizada para recursos da AWS, usando políticas baseadas em identidade e recursos?",
        options: [ "AWS CloudTrail", "AWS Identity and Access Management (IAM)", "AWS Secrets Manager", "AWS Config" ],
        correctAnswer: "b",
        explanation: "IAM permite gerenciar o controle de acesso de forma centralizada para recursos da AWS, utilizando políticas baseadas em identidade e recursos.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "100. Se você deseja auditar as atividades de gerenciamento de sua conta AWS, como criar, modificar ou excluir recursos, qual serviço AWS deve usar?",
        options: [ "AWS CloudWatch", "AWS CloudTrail", "AWS Config", "Amazon Macie" ],
        correctAnswer: "b",
        explanation: "AWS CloudTrail registra todas as atividades de gerenciamento em sua conta, como criar, modificar ou excluir recursos.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "101. Qual serviço AWS ajuda a identificar informações de identificação pessoal (PII) armazenadas no Amazon S3?",
        options: [ "AWS KMS", "Amazon Macie", "AWS WAF", "AWS Secrets Manager" ],
        correctAnswer: "b",
        explanation: "Amazon Macie ajuda a identificar dados sensíveis, incluindo informações de identificação pessoal (PII) armazenadas no Amazon S3.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "102. Qual recurso da AWS permite que você criptografe dados em trânsito entre seus serviços e clientes para proteger a integridade dos dados?",
        options: [ "AWS Shield", "AWS WAF", "AWS Certificate Manager (ACM)", "AWS Glue" ],
        correctAnswer: "c",
        explanation: "AWS Certificate Manager (ACM) gerencia certificados SSL/TLS para criptografar dados em trânsito entre serviços e clientes.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "103. Qual serviço AWS oferece avaliação contínua de vulnerabilidades de segurança e recomendações para melhorar a postura de segurança dos seus recursos?", // Corrigido de 102
        options: [ "AWS Trusted Advisor", "AWS Inspector", "Amazon GuardDuty", "AWS Config" ],
        correctAnswer: "b",
        explanation: "AWS Inspector é usado para realizar varreduras automáticas de compliance em seus recursos e identificar vulnerabilidades.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "104. Qual serviço AWS fornece autenticação multifator (MFA) para proteger contas de usuários na AWS?",
        options: [ "AWS IAM", "AWS Secrets Manager", "AWS CloudTrail", "AWS KMS" ],
        correctAnswer: "a",
        explanation: "AWS IAM permite configurar autenticação multifator (MFA) para proteger contas de usuários na AWS.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "105. Quais são os principais benefícios de usar o AWS Key Management Service (KMS) para gerenciar chaves de criptografia na AWS?",
        options: [ "Gerenciamento centralizado de chaves e integração com serviços AWS", "Proteção contra ataques DDoS e análise de comportamento de rede", "Armazenamento de grandes volumes de dados e cache distribuído", "Gerenciamento de segredos e políticas de retenção de dados" ],
        correctAnswer: "a",
        explanation: "AWS KMS oferece gerenciamento centralizado de chaves de criptografia e se integra a diversos serviços da AWS para garantir a segurança dos dados.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "106. Qual serviço AWS permite monitorar e responder automaticamente a eventos de segurança em sua conta AWS, como alterações em grupos de segurança?",
        options: [ "AWS CloudTrail", "AWS Config", "AWS CloudWatch", "AWS Security Hub" ],
        correctAnswer: "b",
        explanation: "AWS Config permite monitorar e responder automaticamente a alterações de configuração, incluindo segurança, em sua conta AWS.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "107. Qual serviço AWS ajuda a auditar e gerenciar as configurações de conformidade de recursos AWS, monitorando continuamente suas alterações?",
        options: [ "AWS Trusted Advisor", "AWS CloudWatch", "AWS Config", "AWS GuardDuty" ],
        correctAnswer: "c",
        explanation: "AWS Config monitora continuamente os recursos AWS, garantindo que estejam em conformidade com as políticas de configuração.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "108. Se você quiser garantir que apenas certos IPs possam acessar sua aplicação web hospedada na AWS, qual serviço deve ser usado para aplicar essas regras?",
        options: [ "AWS IAM", "AWS WAF", "AWS CloudTrail", "Amazon Macie" ],
        correctAnswer: "b",
        explanation: "AWS WAF permite criar regras de firewall, como restrições de IP, para controlar o acesso a sua aplicação web.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "109. Qual recurso da AWS permite criptografar os dados em repouso, fornecendo integração com outros serviços AWS para facilitar o gerenciamento de chaves de criptografia?",
        options: [ "AWS Key Management Service (KMS)", "AWS IAM", "AWS Secrets Manager", "Amazon S3" ],
        correctAnswer: "a",
        explanation: "O AWS KMS é usado para criptografar dados em repouso e gerenciar chaves de criptografia de forma centralizada e segura.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "110. Quais serviços AWS permitem a configuração de políticas de firewall para proteger aplicações web contra ameaças comuns, como SQL injection?",
        options: [ "AWS WAF e AWS Shield", "AWS Config e Amazon GuardDuty", "AWS CloudTrail e AWS Inspector", "AWS Trusted Advisor e AWS Security Hub" ],
        correctAnswer: "a",
        explanation: "O AWS WAF protege contra ameaças como SQL injection, e o AWS Shield protege contra ataques DDoS.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "111. Qual ferramenta AWS oferece recomendações de segurança, desempenho, economia de custos e tolerância a falhas para ajudar a otimizar suas aplicações?",
        options: [ "AWS CloudTrail", "AWS Trusted Advisor", "AWS Config", "Amazon GuardDuty" ],
        correctAnswer: "b",
        explanation: "O AWS Trusted Advisor fornece recomendações em diversas áreas, incluindo segurança, para otimizar seus recursos AWS.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "112. Qual serviço AWS pode ser usado para controlar e auditar as permissões e o acesso de usuários e grupos a recursos específicos da AWS?",
        options: [ "AWS IAM", "AWS Shield", "Amazon Macie", "AWS Certificate Manager (ACM)" ],
        correctAnswer: "a",
        explanation: "AWS IAM controla o acesso de usuários e grupos aos recursos AWS com políticas baseadas em permissões.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "113. Quais serviços AWS permitem inspecionar, bloquear ou permitir tráfego de rede baseado em regras predefinidas de segurança?",
        options: [ "Grupos de Segurança e NACLs (Network Access Control Lists)", "AWS Shield e AWS WAF", "AWS IAM e AWS Secrets Manager", "AWS CloudTrail e AWS Config" ],
        correctAnswer: "a",
        explanation: "Grupos de Segurança e NACLs permitem definir regras para permitir ou bloquear tráfego de rede nos recursos AWS.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "114. Qual serviço AWS é projetado para gerenciar a conformidade de recursos e fornecer visibilidade contínua do estado de configuração de sua infraestrutura?",
        options: [ "AWS Config", "AWS WAF", "AWS CloudWatch", "AWS GuardDuty" ],
        correctAnswer: "a",
        explanation: "AWS Config monitora e garante a conformidade dos recursos da AWS, fornecendo visibilidade contínua sobre suas configurações.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "115. Se você deseja realizar varreduras automáticas para verificar o compliance dos seus recursos da AWS e garantir que eles estão em conformidade com políticas de segurança, qual serviço deve usar?",
        options: [ "AWS Inspector", "AWS Trusted Advisor", "AWS CloudTrail", "AWS GuardDuty" ],
        correctAnswer: "a",
        explanation: "AWS Inspector é usado para realizar varreduras automáticas de compliance em seus recursos e identificar vulnerabilidades.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "116. Qual serviço AWS permite realizar consultas SQL diretamente em dados armazenados no Amazon S3 sem a necessidade de mover os dados para outro serviço?",
        options: [ "Amazon Redshift", "Amazon Athena", "AWS Glue", "Amazon RDS" ],
        correctAnswer: "b",
        explanation: "Amazon Athena permite executar consultas SQL diretamente em dados armazenados no Amazon S3 sem a necessidade de movê-los.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "117. Qual das seguintes opções permite que você distribua automaticamente o tráfego de entrada em várias instâncias do EC2 em uma ou mais zonas de disponibilidade?",
        options: [ "AWS Auto Scaling", "Amazon Route 53", "Elastic Load Balancing (ELB)", "AWS Direct Connect" ],
        correctAnswer: "c",
        explanation: "ELB distribui automaticamente o tráfego de entrada entre várias instâncias EC2 para garantir alta disponibilidade.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "118. Qual serviço AWS é usado para criar uma rede de entrega de conteúdo (CDN), permitindo que o conteúdo seja entregue aos usuários com baixa latência?",
        options: [ "Amazon CloudFront", "AWS WAF", "AWS Lambda", "Amazon S3" ],
        correctAnswer: "a",
        explanation: "Amazon CloudFront é uma CDN que entrega conteúdo globalmente com baixa latência.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "119. Qual estratégia dos \"5 R\" envolve a substituição de uma aplicação legada por uma solução SaaS equivalente, abandonando o software anterior?",
        options: [ "Rehost", "Replatform", "Refactor", "Repurchase" ],
        correctAnswer: "d",
        explanation: "Repurchase envolve a substituição de uma aplicação legada por uma solução SaaS equivalente, abandonando o software anterior.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "120. Quais são as principais vantagens do Amazon S3 ao armazenar dados?",
        options: [ "Alta durabilidade e disponibilidade", "Criptografia em trânsito e em repouso", "Capacidade limitada de armazenamento", "Alta latência para grandes volumes de dados" ],
        correctAnswer: ["a", "b"],
        explanation: "Amazon S3 oferece alta durabilidade, disponibilidade e suporte para criptografia, sendo ideal para armazenamento de dados.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "121. Qual serviço AWS facilita a extração, transformação e carga (ETL) de dados para prepará-los para análise?",
        options: [ "AWS Glue", "Amazon Redshift", "AWS DataSync", "Amazon S3" ],
        correctAnswer: "a",
        explanation: "AWS Glue é um serviço gerenciado de ETL que facilita a preparação de dados para análise.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "122. Qual serviço AWS permite a criação e o gerenciamento de certificados SSL/TLS para proteger a comunicação entre aplicativos e sites?",
        options: [ "AWS KMS", "AWS Certificate Manager (ACM)", "Amazon GuardDuty", "AWS Secrets Manager" ],
        correctAnswer: "b",
        explanation: "AWS ACM facilita o gerenciamento de certificados SSL/TLS, protegendo a comunicação entre aplicativos e sites.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "123. Qual serviço AWS permite a transferência segura de grandes volumes de dados físicos entre seus data centers e a AWS, usando dispositivos físicos?",
        options: [ "AWS Snowball", "AWS Direct Connect", "AWS VPN", "AWS DataSync" ],
        correctAnswer: "a",
        explanation: "AWS Snowball é um dispositivo físico usado para transferir grandes volumes de dados entre data centers e a AWS.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "124. Para uma aplicação que requer alta taxa de leitura e escrita e precisa de escalabilidade automática, qual serviço AWS seria mais indicado?",
        options: [ "Amazon RDS", "Amazon DynamoDB", "Amazon Redshift", "AWS Lambda" ],
        correctAnswer: "b",
        explanation: "Amazon DynamoDB é um banco de dados NoSQL que oferece escalabilidade automática e suporta altas taxas de leitura e escrita.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "125. Qual serviço AWS permite monitorar métricas de desempenho e criar alarmes com base no uso de recursos, como instâncias EC2?",
        options: [ "AWS CloudTrail", "Amazon CloudWatch", "AWS Config", "AWS Inspector" ],
        correctAnswer: "b",
        explanation: "Amazon CloudWatch monitora métricas de desempenho e permite a criação de alarmes para recursos como EC2.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "126. Qual serviço AWS permite a implementação de regras de firewall em nível de rede para controlar o tráfego de entrada e saída em suas sub-redes?",
        options: [ "AWS WAF", "Grupos de Segurança", "AWS CloudTrail", "NACL (Network Access Control List)" ],
        correctAnswer: ["b", "d"],
        explanation: "Grupos de Segurança e NACLs são usados para implementar controle de tráfego em nível de rede em uma VPC. Grupos de Segurança controlam tráfego de entrada e saída em instâncias EC2, e NACLs controlam o tráfego em sub-redes.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "127. Qual serviço AWS é ideal para configurar uma rede privada virtual (VPC) entre sua infraestrutura local e a AWS usando uma conexão segura e criptografada?",
        options: [ "AWS Direct Connect", "Amazon CloudFront", "AWS VPN", "Elastic Load Balancing (ELB)" ],
        correctAnswer: "c",
        explanation: "AWS VPN oferece uma conexão segura e criptografada entre a AWS e sua infraestrutura local, criando uma rede privada virtual (VPC).",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "128. Para proteger dados em trânsito entre clientes e servidores, qual serviço AWS gerencia a emissão e o gerenciamento de certificados SSL/TLS?",
        options: [ "AWS IAM", "AWS Certificate Manager (ACM)", "AWS KMS", "AWS WAF" ],
        correctAnswer: "b",
        explanation: "O ACM gerencia certificados SSL/TLS para criptografar dados em trânsito entre clientes e servidores.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "129. Quais são as duas principais vantagens do uso de Grupos de Segurança em uma VPC da AWS?",
        options: [ "Controle de tráfego de entrada e saída", "Gerenciamento de políticas de acesso por região", "Capacidade de permitir ou negar explicitamente o tráfego", "Gerenciamento centralizado de permissões para todos os usuários" ],
        correctAnswer: ["a", "c"],
        explanation: "Grupos de Segurança permitem controlar o tráfego de entrada e saída e configuram regras de permissão. (Nota: SGs não negam explicitamente, mas NACLs sim. Esta explicação original pode estar confusa, mas SGs controlam tráfego).",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "130. Qual serviço AWS é projetado para proteger aplicações web contra ataques como injeções de SQL e cross-site scripting (XSS)?",
        options: [ "AWS WAF", "AWS Shield", "Amazon GuardDuty", "AWS Config" ],
        correctAnswer: "a",
        explanation: "O AWS WAF protege aplicações web contra ameaças como SQL injection e XSS.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "131. Para armazenar grandes volumes de dados e fazer consultas SQL interativas sobre eles sem mover os dados de um bucket S3, qual serviço AWS é mais adequado?",
        options: [ "Amazon Redshift", "Amazon Athena", "AWS Glue", "Amazon RDS" ],
        correctAnswer: "b",
        explanation: "Amazon Athena permite consultas SQL interativas diretamente em dados armazenados no Amazon S3 sem a necessidade de movê-los.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "132. Qual serviço AWS permite criar uma conexão dedicada e de baixa latência entre seus data centers e a AWS, sem passar pela internet pública?",
        options: [ "AWS VPN", "AWS Direct Connect", "Elastic Load Balancing (ELB)", "AWS DataSync" ],
        correctAnswer: "b",
        explanation: "O AWS Direct Connect oferece uma conexão dedicada entre data centers locais e a AWS, evitando a internet pública.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "133. Qual serviço AWS permite gerenciar automaticamente instâncias EC2 em resposta a mudanças de demanda de tráfego?",
        options: [ "AWS Auto Scaling", "Elastic Load Balancing (ELB)", "AWS Lambda", "Amazon CloudFront" ],
        correctAnswer: "a",
        explanation: "AWS Auto Scaling gerencia automaticamente as instâncias EC2 em resposta às mudanças de demanda, garantindo escalabilidade e otimização de custos.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "134. Quais são os principais recursos do Amazon S3 Glacier Deep Archive?",
        options: [ "Armazenamento de dados de longo prazo com custo extremamente baixo", "Alta taxa de leitura e escrita para dados em tempo real", "Armazenamento temporário de dados", "Recuperação de dados rápida para armazenamento acessado com frequência" ],
        correctAnswer: "a",
        explanation: "O S3 Glacier Deep Archive é ideal para armazenamento de dados de longo prazo que não precisam ser acessados com frequência, a um custo extremamente baixo.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "135. Qual serviço AWS é ideal para orquestrar fluxos de trabalho complexos, divididos em várias etapas, usando diferentes serviços da AWS?",
        options: [ "AWS Lambda", "AWS Step Functions", "Amazon SQS", "Amazon SNS" ],
        correctAnswer: "b",
        explanation: "AWS Step Functions orquestra fluxos de trabalho complexos divididos em várias etapas, integrando diferentes serviços da AWS.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "136. Qual serviço da AWS permite automatizar o gerenciamento de chaves de criptografia e permite integrar essas chaves com outros serviços AWS para garantir a segurança dos dados?",
        options: [ "AWS Secrets Manager", "AWS Key Management Service (KMS)", "AWS Certificate Manager (ACM)", "Amazon GuardDuty" ],
        correctAnswer: "b",
        explanation: "O AWS KMS permite o gerenciamento centralizado de chaves de criptografia e a integração com outros serviços AWS para garantir a segurança dos dados.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "137. Qual é o objetivo principal do AWS CloudFormation?",
        options: [ "Monitorar o uso de recursos e criar alarmes de desempenho", "Orquestrar a execução de processos de machine learning", "Modelar e provisionar automaticamente infraestrutura na nuvem usando templates", "Gerenciar contas e permissões de usuários" ],
        correctAnswer: "c",
        explanation: "O AWS CloudFormation automatiza o provisionamento e modelagem de infraestrutura na nuvem por meio de templates.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "138. Qual serviço AWS oferece um armazenamento de arquivos altamente disponível e escalável, compartilhado por instâncias EC2 e outros serviços?",
        options: [ "Amazon S3", "Amazon RDS", "Amazon EFS", "Amazon DynamoDB" ],
        correctAnswer: "c",
        explanation: "O Amazon EFS (Elastic File System) oferece armazenamento de arquivos altamente disponível e escalável, compartilhado por instâncias EC2 e outros serviços.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "139. Qual estratégia dos \"5 R\" deve ser usada quando uma aplicação existente é otimizada para a nuvem, com pequenas alterações no código, sem uma reescrita completa?",
        options: [ "Refactor", "Replatform", "Repurchase", "Retire" ],
        correctAnswer: "b",
        explanation: "Replatform envolve pequenas alterações no código ou arquitetura da aplicação para otimizar o desempenho na nuvem sem uma reescrita completa.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "140. Qual serviço AWS permite realizar replicação automática e sincronização de dados entre buckets do Amazon S3 em diferentes regiões?",
        options: [ "AWS Storage Gateway", "Amazon S3 Cross-Region Replication", "AWS DataSync", "Amazon CloudFront" ],
        correctAnswer: "b",
        explanation: "O S3 Cross-Region Replication permite replicar automaticamente os dados entre buckets S3 em diferentes regiões.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "141. Quais serviços AWS oferecem monitoramento e alertas de atividades suspeitas ou anômalas para proteger sua infraestrutura na nuvem?",
        options: [ "AWS CloudTrail e AWS Config", "AWS GuardDuty e Amazon Macie", "AWS Secrets Manager e AWS KMS", "AWS WAF e AWS Shield" ],
        correctAnswer: "b",
        explanation: "Ambos os serviços oferecem monitoramento e detecção de atividades suspeitas. GuardDuty foca em ameaças gerais, enquanto o Macie se concentra na proteção de dados sensíveis.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "142. Qual serviço AWS permite escalar automaticamente clusters de contêineres baseados em Kubernetes sem a necessidade de gerenciar servidores subjacentes?",
        options: [ "Amazon ECS", "Amazon EKS", "AWS Lambda", "AWS Fargate" ],
        correctAnswer: "d",
        explanation: "AWS Fargate permite escalar automaticamente clusters de contêineres Kubernetes sem a necessidade de gerenciar servidores subjacentes.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "143. Qual recurso da AWS pode ser usado para distribuir automaticamente o tráfego de uma aplicação em várias instâncias EC2, aumentando a resiliência e disponibilidade?",
        options: [ "AWS Auto Scaling", "Elastic Load Balancing (ELB)", "AWS CloudFormation", "Amazon CloudFront" ],
        correctAnswer: "b",
        explanation: "O ELB distribui automaticamente o tráfego de rede entre várias instâncias EC2, melhorando a resiliência e disponibilidade.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "144. Qual serviço da AWS oferece detecção de ameaças em tempo real e usa machine learning para identificar atividades maliciosas em sua conta AWS?",
        options: [ "AWS Shield", "Amazon GuardDuty", "AWS CloudTrail", "AWS WAF" ],
        correctAnswer: "b",
        explanation: "Amazon GuardDuty oferece detecção de ameaças em tempo real, utilizando machine learning para identificar atividades maliciosas.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "145. Qual serviço AWS fornece uma conexão segura e privada entre seu data center local e a AWS, permitindo alta largura de banda e baixa latência?",
        options: [ "AWS Direct Connect", "AWS VPN", "AWS Snowball", "Amazon Route 53" ],
        correctAnswer: "a",
        explanation: "O AWS Direct Connect fornece uma conexão segura e privada entre data centers locais e a AWS, oferecendo alta largura de banda e baixa latência.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "146. Qual serviço AWS oferece suporte para migração de bancos de dados com mínima interrupção, permitindo a replicação contínua de dados entre diferentes tipos de bancos de dados?",
        options: [ "AWS Database Migration Service (DMS)", "AWS DataSync", "AWS Storage Gateway", "Amazon RDS" ],
        correctAnswer: "a",
        explanation: "O AWS DMS permite migração de bancos de dados com mínima interrupção, incluindo replicação contínua de dados.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "147. Quais serviços AWS permitem o armazenamento de dados em cache para reduzir a latência de leitura e melhorar o desempenho de aplicativos?",
        options: [ "Amazon RDS e AWS Glue", "Amazon ElastiCache e Amazon DynamoDB Accelerator (DAX)", "AWS Lambda e AWS Step Functions", "Amazon S3 e AWS DataSync" ],
        correctAnswer: "b",
        explanation: "Ambos os serviços fornecem caching para melhorar o desempenho de leitura e reduzir a latência em aplicativos.",
        multiSelectExplicit: true
    },
    {
        category: "PERGUNTAS PAULO",
        question: "148. Qual recurso do Amazon S3 permite mover automaticamente dados entre diferentes camadas de armazenamento com base em padrões de uso, otimizando o custo?",
        options: [ "Amazon S3 Glacier", "Amazon S3 Versioning", "Amazon S3 Intelligent-Tiering", "Amazon S3 Cross-Region Replication" ],
        correctAnswer: "c",
        explanation: "O S3 Intelligent-Tiering move automaticamente os dados entre diferentes camadas de armazenamento com base nos padrões de uso, otimizando o custo.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "149. Para criar uma política de controle de acesso que limita o acesso a recursos AWS com base em condições específicas, como endereço IP ou horário do dia, qual serviço AWS deve ser usado?",
        options: [ "AWS CloudTrail", "AWS Identity and Access Management (IAM)", "AWS Secrets Manager", "AWS KMS" ],
        correctAnswer: "b",
        explanation: "O IAM permite criar políticas detalhadas de controle de acesso com base em condições específicas, como IP ou horário.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "150. Qual serviço AWS oferece um banco de dados NoSQL totalmente gerenciado, conhecido por fornecer baixa latência em grande escala para leituras e gravações?",
        options: [ "Amazon RDS", "Amazon Aurora", "Amazon DynamoDB", "Amazon ElastiCache" ],
        correctAnswer: "c",
        explanation: "DynamoDB é um banco de dados NoSQL totalmente gerenciado, conhecido por sua baixa latência e escalabilidade automática.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "151. Qual serviço AWS pode ser utilizado para analisar grandes volumes de dados em tempo real, permitindo a ingestão e processamento contínuos de fluxos de dados?",
        options: [ "Amazon Kinesis", "AWS DataSync", "Amazon RDS", "Amazon S3 Glacier" ],
        correctAnswer: "a",
        explanation: "Amazon Kinesis permite ingestão e processamento de dados em tempo real, sendo ideal para grandes volumes de dados.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "152. Qual serviço AWS é projetado para gerenciar e implementar automaticamente atualizações de patches de segurança e software em instâncias EC2?",
        options: [ "AWS Systems Manager", "AWS Auto Scaling", "AWS Inspector", "AWS Trusted Advisor" ],
        correctAnswer: "a",
        explanation: "O Systems Manager oferece recursos de gerenciamento de instâncias EC2, including automação de atualizações de software e patches de segurança.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "153. Qual serviço AWS permite armazenar dados de backup de uma aplicação local em um serviço de armazenamento AWS, com integração entre ambientes on-premises e a nuvem?",
        options: [ "AWS DataSync", "AWS Storage Gateway", "Amazon S3 Glacier", "Amazon Elastic File System (EFS)" ],
        correctAnswer: "b",
        explanation: "AWS Storage Gateway permite integração entre ambientes on-premises e a nuvem, facilitando o backup de dados para a AWS.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "154. Para proteger sua infraestrutura contra ataques DDoS, qual serviço AWS oferece proteção automática e mitigação de ataques de camada de rede?",
        options: [ "AWS WAF", "AWS Shield", "AWS CloudTrail", "Amazon Macie" ],
        correctAnswer: "b",
        explanation: "O AWS Shield oferece proteção automática contra ataques DDoS, incluindo mitigação de ataques de camada de rede.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "155. Qual serviço AWS pode ser usado para implementar ambientes de desenvolvimento, teste e produção de forma rápida e fácil, incluindo balanceamento de carga, escalabilidade automática e monitoramento?",
        options: [ "AWS Lambda", "AWS Elastic Beanstalk", "Amazon EC2", "AWS CloudFormation" ],
        correctAnswer: "b",
        explanation: "AWS Elastic Beanstalk permite a criação rápida de ambientes de desenvolvimento, teste e produção, com recursos como balanceamento de carga e escalabilidade automática.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "156. Qual serviço AWS permite criar e gerenciar pipelines de CI/CD (integração contínua e entrega contínua) para automatizar a implantação de aplicativos?",
        options: [ "AWS CodePipeline", "AWS CloudFormation", "AWS Lambda", "Amazon RDS" ],
        correctAnswer: "a",
        explanation: "O AWS CodePipeline é usado para criar e gerenciar pipelines de CI/CD, permitindo a automação do processo de implantação de aplicativos.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "157. Qual estratégia dos \"5 R\" envolve a migração de uma aplicação existente para a nuvem sem fazer modificações na arquitetura ou código da aplicação?",
        options: [ "Refactor", "Replatform", "Rehost", "Repurchase" ],
        correctAnswer: "c",
        explanation: "Rehost, ou \"lift-and-shift\", envolve migrar uma aplicação para a nuvem sem modificar a arquitetura ou o código da aplicação.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "158. Para otimizar os custos e simplificar o gerenciamento de armazenamento de arquivos para grandes volumes de dados acessados com pouca frequência, qual serviço AWS você deve usar?",
        options: [ "Amazon S3 Glacier", "Amazon EFS", "Amazon DynamoDB", "AWS Snowball" ],
        correctAnswer: "a",
        explanation: "O Amazon S3 Glacier é ideal para armazenar grandes volumes de dados acessados com pouca frequência, otimizando custos.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "159. Qual dos seguintes serviços AWS oferece uma solução de banco de dados orientada a grafos, projetada para armazenar e consultar dados que exigem relacionamentos complexos?",
        options: [ "Amazon Redshift", "Amazon RDS", "Amazon Neptune", "Amazon DynamoDB" ],
        correctAnswer: "c",
        explanation: "Amazon Neptune é um banco de dados orientado a grafos, projetado para armazenar e consultar dados com relacionamentos complexos.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "160. Qual serviço AWS oferece um ambiente gerenciado para desenvolver, testar e implantar aplicativos de contêineres usando Kubernetes?",
        options: [ "Amazon ECS", "Amazon EKS", "AWS Lambda", "AWS Fargate" ],
        correctAnswer: "b",
        explanation: "Amazon EKS oferece um ambiente gerenciado para executar contêineres Kubernetes sem gerenciar a infraestrutura subjacente.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "161. Para proteger dados armazenados no Amazon S3 com criptografia, qual serviço AWS permite gerenciar chaves de criptografia de forma centralizada?",
        options: [ "AWS KMS", "AWS Secrets Manager", "Amazon GuardDuty", "AWS WAF" ],
        correctAnswer: "a",
        explanation: "O AWS Key Management Service (KMS) permite gerenciar chaves de criptografia de forma centralizada para proteger dados armazenados no Amazon S3.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "162. Qual serviço AWS permite realizar consultas SQL diretamente em dados armazenados no Amazon S3 sem a necessidade de mover os dados para outro serviço?",
        options: [ "Amazon Athena", "Amazon Redshift", "AWS Glue", "Amazon RDS" ],
        correctAnswer: "a",
        explanation: "O Amazon Athena permite realizar consultas SQL diretamente em dados armazenados no Amazon S3 sem movê-los para outro serviço.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "163. Qual serviço AWS permite orquestrar processos de automação complexos e gerenciar workflows compostos por múltiplos serviços da AWS?",
        options: [ "AWS Step Functions", "Amazon SNS", "Amazon SQS", "AWS Lambda" ],
        correctAnswer: "a",
        explanation: "AWS Step Functions permite orquestrar processos complexos e gerenciar workflows que envolvem múltiplos serviços da AWS.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "164. Qual serviço AWS permite criar políticas de segurança personalizadas que controlam o acesso a buckets do Amazon S3 com base em condições como IP, hora do dia ou VPC?",
        options: [ "AWS WAF", "Amazon S3 Bucket Policies", "AWS IAM", "AWS CloudTrail" ],
        correctAnswer: "b",
        explanation: "Amazon S3 Bucket Policies permitem criar políticas de segurança personalizadas que controlam o acesso a buckets do S3 com base em diversas condições.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "165. Qual serviço AWS permite analisar automaticamente a configuração de recursos AWS para garantir conformidade com as melhores práticas de segurança e compliance?",
        options: [ "AWS Config", "AWS Trusted Advisor", "Amazon Macie", "AWS CloudTrail" ],
        correctAnswer: "a",
        explanation: "O AWS Config permite monitorar e analisar continuamente a configuração de recursos AWS, garantindo conformidade com melhores práticas de segurança e compliance.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "166. Qual serviço AWS permite proteger seus aplicativos contra ataques distribuídos de negação de serviço (DDoS) e oferece proteção em nível de rede e de aplicação?",
        options: [ "AWS WAF", "AWS Shield", "AWS GuardDuty", "Amazon CloudFront" ],
        correctAnswer: "b",
        explanation: "O AWS Shield oferece proteção contra ataques DDoS em nível de rede e aplicação, complementando o AWS WAF para segurança de aplicações web.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "167. Qual serviço AWS permite configurar, gerenciar e manter bancos de dados relacionais com suporte para múltiplos mecanismos de banco de dados, como MySQL, PostgreSQL e SQL Server?",
        options: [ "Amazon DynamoDB", "Amazon Aurora", "Amazon RDS", "Amazon Redshift" ],
        correctAnswer: "c",
        explanation: "O Amazon RDS gerencia bancos de dados relacionais com suporte para MySQL, PostgreSQL, SQL Server e outros mecanismos.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "168. Qual serviço AWS pode ser usado para realizar extração, transformação e carga (ETL) de dados de maneira automatizada, preparando-os para análises?",
        options: [ "Amazon Athena", "AWS DataSync", "AWS Glue", "AWS CloudTrail" ],
        correctAnswer: "c",
        explanation: "O AWS Glue é uma solução de ETL automatizada que prepara dados para análise, facilitando a transformação e a movimentação de dados.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "169. Para realizar consultas interativas e análises em tempo real sobre grandes fluxos de dados que chegam continuamente, qual serviço AWS seria o mais indicado?",
        options: [ "Amazon S3", "Amazon Kinesis Data Analytics", "AWS Glue", "AWS Lambda" ],
        correctAnswer: "b",
        explanation: "O Amazon Kinesis Data Analytics é projetado para consultas interativas e análise de fluxos de dados em tempo real.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "170. Qual serviço AWS fornece monitoramento de infraestrutura em tempo real, permitindo a visualização de métricas e a criação de alarmes para recursos como EC2 e RDS?",
        options: [ "AWS CloudTrail", "Amazon CloudWatch", "AWS Config", "Amazon GuardDuty" ],
        correctAnswer: "b",
        explanation: "O Amazon CloudWatch monitora métricas de desempenho em tempo real e permite a criação de alarmes para diversos recursos AWS.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "171. Qual serviço AWS pode ser usado para criar e gerenciar chaves de API e credenciais de banco de dados de maneira segura, com a capacidade de rotação automática?",
        options: [ "AWS KMS", "AWS IAM", "AWS Secrets Manager", "Amazon Macie" ],
        correctAnswer: "c",
        explanation: "O AWS Secrets Manager gerencia segredos, como credenciais e chaves de API, com suporte para rotação automática.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "172. Quais são os benefícios de usar o Amazon S3 Versioning para armazenamento de objetos?",
        options: [ "Melhoria na latência de leitura e gravação de dados", "Manutenção de várias versões de um objeto e proteção contra exclusão acidental", "Melhor desempenho para dados frequentemente acessados", "Custo reduzido para grandes volumes de dados não acessados com frequência" ],
        correctAnswer: "b",
        explanation: "O S3 Versioning permite manter várias versões de um objeto, protegendo dados contra exclusões acidentais.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "173. Qual serviço AWS permite conectar redes privadas virtuais (VPCs) em diferentes regiões da AWS para facilitar a comunicação entre elas?",
        options: [ "AWS Direct Connect", "VPC Peering", "AWS VPN", "Amazon CloudFront" ],
        correctAnswer: "b",
        explanation: "O VPC Peering permite conectar redes privadas virtuais em diferentes regiões da AWS, facilitando a comunicação entre elas.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "174. Qual serviço AWS permite que empresas usem contêineres Docker para executar, escalar e gerenciar seus aplicativos em clusters de forma automatizada?",
        options: [ "Amazon RDS", "AWS Lambda", "Amazon ECS", "AWS CloudFormation" ],
        correctAnswer: "c",
        explanation: "O Amazon ECS permite executar, escalar e gerenciar aplicativos em contêineres Docker de forma automatizada em clusters.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "175. Qual serviço AWS facilita a criação de um ambiente serverless para executar código em resposta a eventos sem a necessidade de gerenciar a infraestrutura subjacente?",
        options: [ "AWS Step Functions", "AWS Lambda", "Amazon ECS", "Amazon CloudWatch" ],
        correctAnswer: "b",
        explanation: "O AWS Lambda oferece um ambiente serverless para executar código em resposta a eventos, sem a necessidade de gerenciar a infraestrutura.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "176. Qual serviço AWS facilita a coleta e o processamento de grandes volumes de dados de streaming em tempo real, permitindo a análise contínua dos dados?",
        options: [ "Amazon Kinesis Data Streams", "Amazon S3", "AWS Glue", "Amazon Athena" ],
        correctAnswer: "a",
        explanation: "O Amazon Kinesis Data Streams é projetado para coleta e processamento de grandes volumes de dados de streaming em tempo real.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "177. Qual recurso do Amazon S3 é usado para definir regras automatizadas que movem dados entre diferentes camadas de armazenamento com base em critérios como idade dos dados ou padrões de acesso?",
        options: [ "Amazon S3 Lifecycle Policies", "Amazon S3 Cross-Region Replication", "Amazon S3 Versioning", "Amazon S3 Intelligent-Tiering" ],
        correctAnswer: "a",
        explanation: "As S3 Lifecycle Policies permitem mover dados automaticamente entre camadas de armazenamento com base em critérios predefinidos, como idade e padrões de acesso.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "178. Qual serviço AWS facilita a transferência de grandes volumes de dados para a nuvem AWS de forma física, usando dispositivos robustos, ideal para ambientes sem conectividade confiável?",
        options: [ "AWS DataSync", "AWS Storage Gateway", "AWS Snowball", "AWS Direct Connect" ],
        correctAnswer: "c",
        explanation: "O AWS Snowball é um dispositivo robusto para transferência física de grandes volumes de dados para a AWS, ideal para ambientes com conectividade limitada.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "179. Qual dos seguintes serviços AWS oferece uma plataforma de armazenamento orientada a documentos, compatível com o MongoDB?",
        options: [ "Amazon DynamoDB", "Amazon ElastiCache", "Amazon DocumentDB", "Amazon Neptune" ],
        correctAnswer: "c",
        explanation: "O Amazon DocumentDB é uma plataforma de banco de dados orientada a documentos, compatível com o MongoDB.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "180. Qual serviço AWS permite executar bancos de dados em modo serverless, ajustando automaticamente sua capacidade com base na demanda de uso?",
        options: [ "Amazon Aurora Serverless", "Amazon RDS", "Amazon DynamoDB", "AWS Glue" ],
        correctAnswer: "a",
        explanation: "O Amazon Aurora Serverless permite executar bancos de dados com ajuste automático de capacidade, sem gerenciamento de infraestrutura.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "181. Qual serviço AWS pode ser usado para implementar autenticação multifator (MFA) e controlar permissões de usuários e grupos de forma centralizada?",
        options: [ "AWS KMS", "AWS IAM", "AWS CloudTrail", "AWS Config" ],
        correctAnswer: "b",
        explanation: "O AWS IAM gerencia permissões de usuários e grupos e permite implementar autenticação multifator (MFA) para proteger contas.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "182. Qual estratégia dos \"5 R\" deve ser utilizada quando uma aplicação precisa ser reescrita ou reorganizada para maximizar os benefícios da nuvem, como escalabilidade e resiliência?",
        options: [ "Rehost", "Replatform", "Refactor", "Repurchase" ],
        correctAnswer: "c",
        explanation: "Refactor envolve a reescrita de uma aplicação para maximizar os benefícios da nuvem, como escalabilidade e resiliência.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "183. Qual serviço AWS é recomendado para criar dashboards interativos e relatórios com visualizações de dados diretamente a partir de fontes como o Amazon S3 ou Redshift?",
        options: [ "Amazon QuickSight", "Amazon Athena", "AWS Glue", "Amazon CloudWatch" ],
        correctAnswer: "a",
        explanation: "O Amazon QuickSight é uma ferramenta de BI que permite criar dashboards interativos e relatórios a partir de várias fontes de dados.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "184. Qual dos seguintes serviços AWS é projetado para gerenciar grandes volumes de dados em tempo real, permitindo a análise contínua de streams de dados?",
        options: [ "AWS DataSync", "Amazon Kinesis Data Analytics", "Amazon S3 Glacier", "AWS Glue" ],
        correctAnswer: "b",
        explanation: "O Kinesis Data Analytics é projetado para análise contínua de streams de dados em tempo real.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "185. Qual serviço AWS oferece uma maneira simples e automatizada de gerenciar e implementar servidores de aplicações e recursos como bancos de dados, balanceamento de carga e escalabilidade?",
        options: [ "AWS Lambda", "AWS Elastic Beanstalk", "AWS Auto Scaling", "AWS CloudFormation" ],
        correctAnswer: "b",
        explanation: "O AWS Elastic Beanstalk automatiza o gerenciamento e implementação de recursos como servidores de aplicações, bancos de dados e balanceamento de carga.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "186. Qual serviço AWS oferece a capacidade de executar e gerenciar aplicações em contêineres Docker sem a necessidade de gerenciar a infraestrutura subjacente?",
        options: [ "Amazon ECS", "AWS Lambda", "AWS Fargate", "Amazon EKS" ],
        correctAnswer: "c",
        explanation: "O AWS Fargate permite executar e gerenciar contêineres Docker sem a necessidade de gerenciar servidores subjacentes, integrando-se com o ECS e EKS.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "187. Qual dos seguintes serviços AWS permite conectar diretamente sua infraestrutura local a um ambiente AWS, garantindo alta largura de banda e baixa latência, sem passar pela internet pública?",
        options: [ "AWS Direct Connect", "AWS VPN", "VPC Peering", "Elastic Load Balancing" ],
        correctAnswer: "a",
        explanation: "O AWS Direct Connect permite conexões privadas e dedicadas entre sua infraestrutura local e a AWS, evitando o uso da internet pública.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "188. Qual serviço AWS é ideal para automatizar processos de gerenciamento de infraestrutura em grande escala, como aplicar patches e executar comandos remotos em instâncias EC2?",
        options: [ "AWS Systems Manager", "AWS Auto Scaling", "AWS Lambda", "Amazon CloudWatch" ],
        correctAnswer: "a",
        explanation: "O AWS Systems Manager facilita a automação de tarefas de gerenciamento, como aplicar patches e executar comandos em grande escala.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "189. Qual recurso do AWS IAM permite conceder permissões temporárias para acessar recursos AWS com base em condições definidas, como uma função específica ou tarefa a ser realizada?",
        options: [ "AWS IAM Roles", "AWS Secrets Manager", "AWS KMS", "AWS Security Hub" ],
        correctAnswer: "a",
        explanation: "As AWS IAM Roles concedem permissões temporárias para acessar recursos AWS com base em tarefas ou funções específicas.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "190. Qual serviço AWS facilita a execução de código em resposta a eventos, como alterações em um bucket S3 ou atualizações de banco de dados, sem a necessidade de provisionar ou gerenciar servidores?",
        options: [ "Amazon EC2", "AWS Lambda", "Amazon RDS", "AWS Glue" ],
        correctAnswer: "b",
        explanation: "O AWS Lambda permite executar código em resposta a eventos sem a necessidade de provisionar ou gerenciar servidores.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "191. Qual serviço AWS oferece uma solução de armazenamento escalável e durável para backups, dados arquivados e outros tipos de armazenamento de longo prazo?",
        options: [ "Amazon S3 Glacier", "Amazon DynamoDB", "Amazon RDS", "Amazon EFS" ],
        correctAnswer: "a",
        explanation: "O Amazon S3 Glacier oferece uma solução escalável e durável para armazenamento de longo prazo e dados arquivados.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "192. Qual serviço AWS permite configurar uma rede privada virtual (VPC) na nuvem, definir sub-redes, tabelas de roteamento e regras de controle de acesso?",
        options: [ "AWS CloudFormation", "AWS Direct Connect", "Amazon VPC", "AWS Config" ],
        correctAnswer: "c",
        explanation: "O Amazon VPC permite configurar redes privadas virtuais, definir sub-redes, criar tabelas de roteamento e gerenciar controle de acesso.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "193. Qual serviço AWS oferece a capacidade de criar e gerenciar uma rede de entrega de conteúdo (CDN), permitindo que o conteúdo seja distribuído com baixa latência aos usuários finais?",
        options: [ "Amazon CloudFront", "Amazon S3", "AWS Global Accelerator", "Amazon VPC" ],
        correctAnswer: "a",
        explanation: "O Amazon CloudFront é um serviço de CDN que distribui conteúdo globalmente com baixa latência.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "194. Qual serviço AWS oferece detecção e análise automatizada de dados sensíveis, como informações de identificação pessoal (PII), em buckets do S3?",
        options: [ "AWS WAF", "Amazon Macie", "AWS Config", "AWS Trusted Advisor" ],
        correctAnswer: "b",
        explanation: "O Amazon Macie oferece detecção automatizada de dados sensíveis, como PII, em buckets S3, ajudando a garantir conformidade e segurança.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "195. Qual serviço AWS permite orquestrar várias etapas de execução de um fluxo de trabalho automatizado e integrar diferentes serviços AWS em um único processo gerenciado?",
        options: [ "AWS Lambda", "AWS Step Functions", "Amazon CloudWatch", "AWS CloudFormation" ],
        correctAnswer: "b",
        explanation: "O AWS Step Functions orquestra fluxos de trabalho automatizados que integram diferentes serviços AWS em um processo gerenciado.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "196. Qual serviço AWS oferece recomendações de segurança, desempenho, tolerância a falhas e otimização de custos para ajudar a otimizar a infraestrutura AWS?",
        options: [ "AWS CloudTrail", "AWS Trusted Advisor", "AWS Config", "AWS Systems Manager" ],
        correctAnswer: "b",
        explanation: "O AWS Trusted Advisor oferece recomendações para otimizar a segurança, desempenho, custo e tolerância a falhas da infraestrutura AWS.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "197. Qual serviço AWS permite armazenar e executar consultas SQL em grandes volumes de dados estruturados diretamente no Amazon S3?",
        options: [ "Amazon RDS", "Amazon Redshift Spectrum", "Amazon Aurora", "AWS Glue" ],
        correctAnswer: "b",
        explanation: "O Amazon Redshift Spectrum permite executar consultas SQL diretamente em grandes volumes de dados armazenados no Amazon S3.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "198. Qual recurso de segurança da AWS permite controlar o tráfego de entrada e saída em instâncias EC2, aplicando regras de firewall em nível de instância?",
        options: [ "AWS WAF", "Grupos de Segurança (Security Groups)", "AWS Shield", "NACL (Network Access Control List)" ],
        correctAnswer: "b",
        explanation: "Os Grupos de Segurança controlam o tráfego de entrada e saída nas instâncias EC2, atuando como firewalls em nível de instância.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "199. Qual dos seguintes serviços AWS é ideal para armazenamento de blocos de dados persistentes, utilizado como armazenamento de disco para instâncias EC2?",
        options: [ "Amazon S3", "Amazon EFS", "Amazon EBS", "Amazon Glacier" ],
        correctAnswer: "c",
        explanation: "O Amazon EBS oferece armazenamento de blocos persistente para instâncias EC2, fornecendo volumes de armazenamento de dados duráveis.",
        multiSelectExplicit: false
    },
    {
        category: "PERGUNTAS PAULO",
        question: "200. Qual serviço AWS permite rastrear e auditar as chamadas de API feitas para serviços da AWS, gerando logs detalhados das atividades de conta?",
        options: [ "AWS CloudTrail", "Amazon CloudWatch", "AWS IAM", "AWS Shield" ],
        correctAnswer: "a",
        explanation: "O AWS CloudTrail rastreia e audita as chamadas de API feitas para os serviços AWS, gerando logs detalhados de atividades da conta para auditoria e segurança.",
        multiSelectExplicit: false
    }, 

    {
    category: "questões jean diogo revisar",
    question: "Sua empresa está planejando implementar uma arquitetura de microsserviços usando contêineres Docker. Qual dos seguintes serviços da AWS seria a melhor escolha para orquestrar e gerenciar esses contêineres?",
    options: [
      "a) AWS Elastic Beanstalk",
      "b) Amazon ECS",
      "c) AWS OpsWorks",
      "d) AWS CloudFormation"
    ],
    correctAnswer: "b",
    explanation: "O Amazon ECS (Elastic Container Service) é o serviço nativo da AWS feito especificamente para orquestrar e gerenciar clusters de contêineres Docker",
    multiSelectExplicit: false
  },
  {
    category: "questões jean diogo revisar",
    question: "Sua empresa precisa de uma solução que garanta o armazenamento de objetos com alta durabilidade, permitindo o acesso frequente a esses dados. Qual solução da AWS oferece o melhor equilíbrio entre custo e desempenho para este caso?",
    options: [
      "a) Amazon S3 Standard",
      "b) Amazon S3 Intelligent-Tiering",
      "c) Amazon S3 One Zone-IA",
      "d) Amazon S3 Glacier Deep Archive"
    ],
    correctAnswer: "a",
    explanation: "Para dados com acesso frequente que exigem alta durabilidade e desempenho imediato, o S3 Standard é a escolha mais apropriada e econômica em termos de taxas de acesso",
    multiSelectExplicit: false
  },
  {
    category: "questões jean diogo revisar",
    question: "Sua empresa está planejando utilizar machine learning em um projeto para prever demandas de mercado. Qual serviço da AWS seria mais apropriado para cientistas de dados que desejam construir, treinar e implantar modelos de machine learning sem precisar gerenciar a infraestrutura subjacente?",
    options: [
      "a) Amazon SageMaker",
      "b) AWS Lambda",
      "c) Amazon EMR",
      "d) AWS Glue"
    ],
    correctAnswer: "a",
    "explanation": "O Amazon SageMaker é um serviço totalmente gerenciado que permite construir, treinar e implantar modelos de machine learning rapidamente",
    multiSelectExplicit: false
  },
  {
    category: "questões jean diogo revisar",
    question: "Você precisa automatizar o processo de implantação e gerenciamento de aplicativos em várias regiões da AWS. Qual dos seguintes serviços ajudaria a orquestrar essas implantações de forma eficaz?",
    options: [
      "a) AWS CloudFormation",
      "b) Amazon Lightsail",
      "c) AWS Elastic Beanstalk",
      "d) Amazon EC2 Auto Scaling"
    ],
    correctAnswer: "a",
    explanation: "O AWS CloudFormation permite modelar e provisionar recursos da AWS de forma automatizada, facilitando a replicação da infraestrutura em múltiplas regiões",
    multiSelectExplicit: false
  },
  {
    category: "questões jean diogo revisar",
    question: "Qual ferramenta da AWS permite aos desenvolvedores analisar e depurar aplicações em produção ao registrar detalhes de chamadas de API e rastrear solicitações e respostas?",
    options: [
      "a) AWS X-Ray",
      "b) Amazon Inspector",
      "c) AWS CloudTrail",
      "d) Amazon CloudWatch"
    ],
    correctAnswer: "a",
    explanation: "O AWS X-Ray ajuda a analisar e depurar aplicações distribuídas, rastreando solicitações e registrando detalhes de chamadas de API",
    multiSelectExplicit: false
  },
  {
    category: "questões jean diogo revisar",
    question: "Você deseja garantir a conformidade regulatória e gerenciar as configurações de segurança em toda a sua infraestrutura da AWS. Qual serviço fornece funcionalidades para monitoramento contínuo e avaliação de configurações para recursos da AWS?",
    options: [
      "a) AWS Config",
      "b) AWS Trusted Advisor",
      "c) AWS Security Hub",
      "d) Amazon GuardDuty"
    ],
    correctAnswer: "a",
    explanation: "O AWS Config permite monitorar e avaliar continuamente as configurações dos recursos da AWS para garantir a conformidade",
    multiSelectExplicit: false
  },
  {
    category: "questões jean diogo revisar",
    question: "Qual configuração de armazenamento do Amazon S3 seria mais apropriada para dados acessados raramente, mas que precisam estar rapidamente disponíveis quando solicitados?",
    options: [
      "a) S3 Standard",
      "b) S3 Intelligent-Tiering",
      "c) S3 One Zone-IA",
      "d) S3 Glacier"
    ],
    correctAnswer: "b",
    explanation: "O S3 Intelligent-Tiering move automaticamente dados não acessados para uma camada de menor custo, mantendo a disponibilidade imediata quando necessário, sendo ideal para padrões de acesso variáveis ou desconhecidos",
    multiSelectExplicit: false
  },
  {
    category: "questões jean diogo revisar",
    question: "Se você precisar restringir o acesso a objetos armazenados em um bucket do S3 apenas para usuários autenticados na sua conta da AWS, qual recurso você usaria?",
    options: [
      "a) AWS IAM Policies",
      "b) S3 Bucket Policies",
      "c) S3 Transfer Acceleration",
      "d) S3 Event Notifications"
    ],
    correctAnswer: "b",
    explanation: "As S3 Bucket Policies são aplicadas diretamente ao bucket e podem restringir o acesso a todos os objetos dentro dele com base em condições específicas, como a conta AWS de origem",
    multiSelectExplicit: false
  },
  {
    category: "questões jean diogo revisar",
    question: "Qual é a finalidade do Amazon S3 Transfer Acceleration?",
    options: [
      "a) Reduzir os custos de transferência de dados entre regiões da AWS",
      "b) Acelerar uploads de arquivos para o S3 usando pontos de presença distribuídos globalmente",
      "c) Melhorar a criptografia de dados armazenados em buckets S3",
      "d) Permitir a replicação automática de dados entre diferentes buckets S3"
    ],
    correctAnswer: "b",
    explanation: "O S3 Transfer Acceleration usa a rede global de Edge Locations da AWS para acelerar uploads de arquivos para o S3 em longas distâncias",
    multiSelectExplicit: false
  },
  {
    category: "questões jean diogo revisar",
    question: "Você está gerenciando uma aplicação que precisa escalar automaticamente com base na demanda de tráfego. Qual recurso do Amazon EC2 você deve utilizar para ajustar automaticamente a capacidade de sua aplicação?",
    options: [
      "a) Elastic Load Balancing",
      "b) Auto Scaling",
      "c) Elastic Beanstalk",
      "d) AWS CloudFormation"
    ],
    correctAnswer: "b",
    explanation: "O Auto Scaling ajusta automaticamente o número de instâncias EC2 para atender à demanda de tráfego da aplicação",
    multiSelectExplicit: false
  },
  {
    category: "questões jean diogo revisar",
    question: "Você deseja conectar sua rede local (on-premises) a uma VPC da AWS para criar uma extensão da sua rede. Qual recurso da AWS permite essa conectividade?",
    options: [
      "a) VPC Peering",
      "b) AWS Direct Connect",
      "c) NAT Gateway",
      "d) VPC Endpoint"
    ],
    correctAnswer: "b",
    explanation: "O AWS Direct Connect estabelece uma conexão de rede dedicada entre suas instalações locais e a AWS",
    multiSelectExplicit: false
  },
  {
    category: "questões jean diogo revisar",
    question: "Qual opção de conectividade da VPC permite que você se conecte a serviços da AWS como o S3 e o DynamoDB sem passar pela internet pública?",
    options: [
      "a) VPC Peering",
      "b) NAT Gateway",
      "c) VPC Endpoint",
      "d) VPN Gateway"
    ],
    correctAnswer: "c",
    explanation: "O VPC Endpoint permite conectar sua VPC a serviços da AWS suportados de forma privada, sem usar um gateway da internet ou NAT",
    multiSelectExplicit: false
  },
  {
    category: "questões jean diogo revisar",
    question: "Se você precisar definir regras de tráfego que sejam aplicadas a um grupo específico de instâncias EC2 dentro de uma VPC, qual recurso você deve usar?",
    options: [
      "a) NACL (Network Access Control List)",
      "b) Tabela de Roteamento",
      "c) Sub-rede",
      "d) Grupo de Segurança"
    ],
    correctAnswer: "d",
    explanation: "Grupos de Segurança atuam como firewalls virtuais no nível da instância para controlar o tráfego de entrada e saída",
    multiSelectExplicit: false
  },
  {
    category: "questões jean diogo revisar",
    question: "Para monitorar o uso e a cobrança de recursos da AWS em sua conta, qual serviço AWS oferece painéis e relatórios detalhados sobre custos?",
    options: [
      "a) AWS CloudTrail",
      "b) AWS Cost Explorer",
      "c) AWS CloudWatch",
      "d) AWS Config"
    ],
    correctAnswer: "b",
    explanation: "O AWS Cost Explorer fornece visualizações e relatórios detalhados para analisar e gerenciar seus custos e uso da AWS",
    multiSelectExplicit: false
  },
  {
    category: "questões jean diogo revisar",
    question: "Qual serviço da AWS permite que você crie e gerencie uma rede privada virtual na nuvem?",
    options: [
      "a) Amazon CloudFront",
      "b) AWS VPN",
      "c) Amazon VPC",
      "d) AWS Direct Connect"
    ],
    correctAnswer: "c",
    explanation: "O Amazon VPC permite provisionar uma seção isolada da nuvem AWS onde você pode lançar recursos em uma rede virtual definida por você",
    multiSelectExplicit: false
  },
  {
    category: "questões jean diogo revisar",
    question: "Qual serviço AWS pode ser usado para converter grandes volumes de dados não estruturados em um formato analisável para fins de relatórios e análise?",
    options: [
      "a) AWS Glue",
      "b) Amazon QuickSight",
      "c) Amazon Athena",
      "d) AWS DataSync"
    ],
    correctAnswer: "a",
    explanation: "O AWS Glue é um serviço de ETL gerenciado que facilita a preparação e carregamento de dados para análise",
    multiSelectExplicit: false
  },
  {
    category: "questões jean diogo revisar",
    question: "Qual dos serviços a seguir permite a execução de scripts e automação de comandos em instâncias do EC2?",
    options: [
      "a) AWS Systems Manager",
      "b) AWS CloudTrail",
      "c) AWS CloudFormation",
      "d) AWS Trusted Advisor"
    ],
    correctAnswer: "a",
    explanation: "O AWS Systems Manager permite gerenciar e automatizar tarefas operacionais em suas instâncias EC2, como a execução de scripts",
    multiSelectExplicit: false
  }


];
        // --- FIM: DADOS DO QUIZ ---


        // --- INÍCIO: LÓGICA DO QUIZ ---

        // Seletores de Elementos
        const dashboardContainer = document.getElementById('dashboard-container');
        const categoryListEl = document.getElementById('category-list');
        const quizContainer = document.getElementById('quiz-container');
        
        const categoryEl = document.getElementById('category');
        const questionNumberEl = document.getElementById('question-number');
        const questionTextEl = document.getElementById('question-text');
        const optionsContainerEl = document.getElementById('options-container');
        const feedbackEl = document.getElementById('feedback');
        const nextBtn = document.getElementById('next-btn');
        
        const quizContentEl = document.getElementById('quiz-content');
        const resultsContainerEl = document.getElementById('results-container');
        const scoreTextEl = document.getElementById('score-text');
        
        const backToDashboardBtn = document.getElementById('back-to-dashboard-btn');
        const backToDashboardResultsBtn = document.getElementById('back-to-dashboard-results-btn');
        const restartQuizBtn = document.getElementById('restart-quiz-btn');

        // Estado do Quiz
        let currentQuizQuestions = [];
        let currentQuestionIndex = 0;
        let score = 0;
        let answerSelected = false;

        // --- Funções Principais ---

        function showDashboard() {
            // Esconde o quiz e mostra o dashboard
            quizContainer.style.display = 'none';
            dashboardContainer.style.display = 'block';
            window.scrollTo(0, 0); // Rola para o topo

            // Limpa categorias antigas
            categoryListEl.innerHTML = '';

            // Encontra categorias únicas
            const categories = [...new Set(allQuizData.map(q => q.category))];

            // Cria botões para cada categoria
            categories.forEach(category => {
                const button = document.createElement('button');
                button.classList.add('category-btn');
                
                // Tenta formatar o nome da categoria
                const parts = category.split(': ');
                let testNumber = parts[0];
                let title = parts.slice(1).join(': ');
                
                if (!title) {
                    title = testNumber; // Caso não tenha ":"
                    button.innerHTML = `<strong>${title}</strong>`;
                } else {
                     button.innerHTML = `<span>${testNumber}</span><strong>${title}</strong>`;
                }
               
                button.addEventListener('click', () => startQuiz(category));
                categoryListEl.appendChild(button);
            });
        }

        function startQuiz(categoryName) {
            // Filtra as perguntas para a categoria selecionada
            currentQuizQuestions = allQuizData.filter(q => q.category === categoryName);
            
            // Reseta o estado do quiz
            currentQuestionIndex = 0;
            score = 0;
            
            // Esconde o dashboard e mostra o quiz
            dashboardContainer.style.display = 'none';
            quizContainer.style.display = 'block';
            window.scrollTo(0, 0); // Rola para o topo
            
            // Garante que a tela de quiz esteja visível e a de resultados, oculta
            quizContentEl.style.display = 'block';
            resultsContainerEl.style.display = 'none';

            // Carrega a primeira pergunta
            loadQuestion();
        }

        function loadQuestion() {
            answerSelected = false;
            feedbackEl.style.display = 'none';
            nextBtn.style.display = 'none'; // Esconde por padrão
            optionsContainerEl.innerHTML = '';

            const currentQuestion = currentQuizQuestions[currentQuestionIndex];

            categoryEl.textContent = currentQuestion.category;
            questionNumberEl.textContent = `Pergunta ${currentQuestionIndex + 1} de ${currentQuizQuestions.length}`;
            questionTextEl.textContent = currentQuestion.question;

            currentQuestion.options.forEach((option, index) => {
                const letter = String.fromCharCode(97 + index); // a, b, c, d...
                const button = document.createElement('button');
                button.classList.add('option-btn');
                button.textContent = `${letter}. ${option}`;
                button.dataset.answer = letter;
                
                // NOVO: Adiciona o listener de clique genérico
                button.addEventListener('click', handleOptionClick); 
                optionsContainerEl.appendChild(button);
            });

            // NOVO: Se for multi-select, mostra o botão "Verificar" agora
            if (currentQuestion.multiSelectExplicit) {
                nextBtn.textContent = 'Verificar Resposta';
                nextBtn.style.display = 'block';
            } else {
                 nextBtn.textContent = 'Próxima Pergunta'; // Texto padrão
            }
        }

        // NOVA FUNÇÃO: Decide o que fazer ao clicar na opção
        function handleOptionClick(e) {
            const selectedButton = e.target;
            const currentQuestion = currentQuizQuestions[currentQuestionIndex];

            // Se a pergunta já foi respondida (travada), não faz nada
            if (answerSelected) return; 

            if (currentQuestion.multiSelectExplicit) {
                // Se for múltipla escolha, apenas marca/desmarca a classe 'selected'
                selectedButton.classList.toggle('selected');
            } else {
                // Se for resposta única, trava e verifica imediatamente
                answerSelected = true; // Trava a pergunta
                checkSingleAnswer(selectedButton); // Chama a função de verificação única
            }
        }
        
        // NOVA FUNÇÃO: Lógica de verificação para Resposta ÚNICA (sua `checkAnswer` antiga)
        function checkSingleAnswer(selectedButton) {
            const selectedAnswer = selectedButton.dataset.answer;
            const currentQuestion = currentQuizQuestions[currentQuestionIndex];
            const correctAnswer = currentQuestion.correctAnswer; // ex: "b"

            feedbackEl.innerHTML = `<strong>Explicação:</strong> ${currentQuestion.explanation}`;
            feedbackEl.style.display = 'block';

            // Desabilita e colore botões
            Array.from(optionsContainerEl.children).forEach(button => {
                button.disabled = true;
                const answer = button.dataset.answer;
                if (answer === correctAnswer) {
                    button.classList.add('correct');
                } else if (answer === selectedAnswer) {
                    button.classList.add('incorrect');
                }
            });

            if (selectedAnswer === correctAnswer) {
                score++;
            }

            // Configura o botão "Próxima"
            if (currentQuestionIndex < currentQuizQuestions.length - 1) {
                nextBtn.textContent = 'Próxima Pergunta';
            } else {
                nextBtn.textContent = 'Ver Resultados';
            }
            nextBtn.style.display = 'block';
        }

        //verificação para MÚLTIPLA Resposta
        function checkMultiAnswer() {
            answerSelected = true; // Trava a pergunta
            const currentQuestion = currentQuizQuestions[currentQuestionIndex];
            
            // 1. Pega as respostas selecionadas pelo usuário
            const selectedButtons = optionsContainerEl.querySelectorAll('.option-btn.selected');
            const selectedAnswers = [];
            selectedButtons.forEach(button => {
                selectedAnswers.push(button.dataset.answer);
            });
            
           
            const correctAnswers = currentQuestion.correctAnswer; // ["a", "c"]
            
           
            const selectedStr = selectedAnswers.sort().join(',');
            const correctStr = correctAnswers.sort().join(',');

            let isCorrect = (selectedStr === correctStr);

            if (isCorrect) {
                score++;
            }
            
    
            feedbackEl.innerHTML = `<strong>Explicação:</strong> ${currentQuestion.explanation}`;
            feedbackEl.style.display = 'block';

            Array.from(optionsContainerEl.children).forEach(button => {
                button.disabled = true;
                const answer = button.dataset.answer;
                
                // Se a resposta ESTÁ no array de corretas
                if (correctAnswers.includes(answer)) {
                    button.classList.add('correct');
                } 
                // Se a resposta foi SELECIONADA mas NÃO ESTÁ no array de corretas
                else if (selectedAnswers.includes(answer)) {
                    button.classList.add('incorrect');
                }
            });

           
            if (currentQuestionIndex < currentQuizQuestions.length - 1) {
                nextBtn.textContent = 'Próxima Pergunta';
            } else {
                nextBtn.textContent = 'Ver Resultados';
            }
            nextBtn.style.display = 'block';
        }


       
        function showNextQuestion() {
            
            currentQuestionIndex++;
            
            if (currentQuestionIndex < currentQuizQuestions.length) {
                loadQuestion();
            } else {
                showResults();
            }
            window.scrollTo(0, 0);
        }

        function showResults() {
            quizContentEl.style.display = 'none';
            resultsContainerEl.style.display = 'block';
            window.scrollTo(0, 0); // 
            
            const percentage = ((score / currentQuizQuestions.length) * 100).toFixed(1);
            scoreTextEl.textContent = `Sua pontuação: ${score} de ${currentQuizQuestions.length} (${percentage}%)`;
        }

        function restartCurrentQuiz() {
            currentQuestionIndex = 0;
            score = 0;
            resultsContainerEl.style.display = 'none';
            quizContentEl.style.display = 'block';
            window.scrollTo(0, 0); 
            loadQuestion();
        }

        // --- Event Listeners ---
        
        // Botão "Próxima" / "Verificar" (LÓGICA MODIFICADA)
        nextBtn.addEventListener('click', () => {
            const currentQuestion = currentQuizQuestions[currentQuestionIndex];

            // Se a pergunta era multi-select E AINDA NÃO FOI RESPONDIDA
            if (currentQuestion.multiSelectExplicit && !answerSelected) {
                checkMultiAnswer(); // Roda a verificação
            } else {
                // Se era single-select (já respondida) ou multi-select (agora respondida)
                showNextQuestion(); // Apenas avança para a próxima
            }
        });
        
        // Botão "Tentar Novamente" (nos resultados)
        restartQuizBtn.addEventListener('click', restartCurrentQuiz);

        // Botões "Voltar" (no quiz e nos resultados)
        backToDashboardBtn.addEventListener('click', showDashboard);
        backToDashboardResultsBtn.addEventListener('click', showDashboard);


        showDashboard();
