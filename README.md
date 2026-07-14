# SCI — Secretária Comercial Inteligente

Protótipo de uma plataforma empresarial para receber, interpretar, validar e organizar pedidos comerciais enviados por portal, e-mail ou documentos.

## Objetivo

A SCI transforma pedidos recebidos em PDF, Excel, Word, CSV, TXT, imagem ou formulário online em informações comerciais estruturadas. O sistema sinaliza divergências e prepara os dados para aprovação humana antes da integração com o ERP.

## Funcionalidades demonstradas

- painel operacional de pedidos;
- interface em espanhol, português e inglês;
- resumo estruturado de pedidos;
- alertas de preço e informações ausentes;
- entrada de documentos em diferentes formatos;
- portal online para clientes;
- análise individual de pedidos;
- layout responsivo para computador e celular.

## Estado do projeto

Esta é uma demonstração visual e funcional com dados fictícios. Ela não acessa e-mails reais, não processa documentos reais e não está integrada a um ERP. Essas capacidades serão desenvolvidas e validadas durante um projeto-piloto com uma empresa parceira.

## Executar localmente

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Depois, abra o endereço informado no terminal.

## Segurança prevista

- separação dos dados por empresa;
- permissões por usuário;
- registro das atividades;
- criptografia;
- aprovação humana antes de ações definitivas;
- opção futura de instalação na infraestrutura da empresa.

## Autoria

Projeto idealizado por Alexandro da Costa Campos.
