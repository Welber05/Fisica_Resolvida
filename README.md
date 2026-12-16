# Física Resolvida

Plataforma de estudo e gestão de questões de Física do ITA, IME e ENEM, com correção interativa, fontes oficiais, roteiros de vídeo, gerador de atividades, login, perfis, papéis administrativos e área de faturamento preparada para evolução futura.

## Recursos principais

- login próprio com e-mail e senha (hash PBKDF2 com salt, sessão em cookie HttpOnly, limite de tentativas com bloqueio progressivo, recuperação por link de uso único);
- onboarding com dados obrigatórios e perfil acadêmico/social opcional;
- papéis de usuário, professor, gerente e administrador;
- CRUD de usuários, inativação, suspensão, bloqueio e anonimização;
- auditoria com separação entre operadores humanos e o ator técnico Codex;
- perfil, endereço, avatar privado em R2 e informações de faturamento em D1;
- Termos de Uso e Aviso de Privacidade versionados;
- acervo ITA/IME e questões exclusivamente de Física do ENEM regular (2009–2024), com gerador de provas e roteiros de resolução.

O passo a passo funcional está em [GUIA_DE_USO.md](./GUIA_DE_USO.md).

## Desenvolvimento local

Requisitos: Node.js compatível com o projeto e `pnpm`.

```bash
pnpm install
pnpm db:generate
pnpm dev
```

Verificações:

```bash
pnpm lint
pnpm build
```

No ambiente publicado, configure `INITIAL_ADMIN_EMAIL` (e, se diferente, `OWNER_EMAIL`) com o e-mail verificado do proprietário. O projeto usa as bindings `DB` para D1 e `FILES` para R2, declaradas em `.openai/hosting.json`.

Variáveis de autenticação:

- `OWNER_EMAIL` / `INITIAL_ADMIN_EMAIL`: e-mail do proprietário/administrador inicial.
- `INITIAL_ADMIN_SETUP_TOKEN`: token único (mínimo 16 caracteres) exigido para criar/assumir a conta do administrador inicial com senha. Defina no ambiente, cadastre-se em `/cadastro?setup=1` com o e-mail do proprietário e o token, e depois remova a variável. Sem ela, o cadastro público nunca produz administrador.
- `APP_BASE_URL`: endereço público do site (ex.: `https://fisica-resolvida.exemplo.com`), usado nos links de recuperação de senha enviados por e-mail.
- `RESEND_API_KEY` + `EMAIL_FROM`: provedor de e-mail transacional para recuperação de senha. Sem eles, o link de redefinição é gerado e válido, mas nenhum e-mail é enviado; a gestão pode gerar o link pelo painel (Usuários → Gerar link de senha) e compartilhar por canal confiável.
- `TRUST_CHATGPT_AUTH_HEADERS=1` (opt-in): só defina atrás do proxy da plataforma que injeta e limpa os cabeçalhos `oai-authenticated-user-*` (OpenAI Sites). Esses cabeçalhos não têm assinatura; fora desse proxy eles são ignorados. Com a flag, a tela de entrada também oferece “Entrar com ChatGPT”.
- `LOCAL_PREVIEW_ADMIN=1` (opt-in): prévia local de curadoria com identidade admin sintética. Só funciona fora de produção; nunca defina em deploy publicado.
- `AUTH_EXPOSE_RESET_LINK_IN_DEV=1` (opt-in, só desenvolvimento): mostra o link de redefinição na tela de “Esqueci minha senha” para teste local sem provedor de e-mail. Nunca defina em produção (o código ignora a flag em produção).

Contas já existentes sem senha definem a primeira pelo link de “Esqueci minha senha” ou pelo link gerado no painel. Códigos de convite são guardados apenas como hash e o código completo só aparece na criação.

Dados pessoais do proprietário não ficam no código: o cadastro é preenchido pelas telas da conta e o e-mail do dono vem das variáveis acima.

## Segurança e monetização

O site deve permanecer privado durante a configuração inicial. O módulo financeiro atual é cadastral e não processa pagamentos nem armazena cartão/CVV. Antes da abertura pública ou cobrança, revise juridicamente os documentos, informe o canal oficial do controlador, configure um provedor de pagamentos e mova conteúdo premium e gabaritos para APIs/armazenamento protegidos no servidor.
