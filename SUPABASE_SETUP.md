# Configuração privada do PDI

O PDI usa o Supabase para autenticação, preferências e fotos. A senha nunca fica no HTML nem no repositório. As fotos são enviadas a um bucket privado; o banco aplica políticas RLS e autoriza apenas o usuário cadastrado como proprietário.

## 1. Preparar o projeto Supabase

1. No SQL Editor do seu projeto existente, execute [`supabase/setup.sql`](./supabase/setup.sql). Se já configurou o projeto anteriormente, execute o script novamente para adicionar as colunas usadas pelas metas, melhorias, organizador e agenda manual.
2. Em Authentication → Settings → User Signups, desative “Allow new users to sign up”. Em Authentication → Users, crie apenas a conta que será usada no PDI.
3. Copie o UUID dessa conta em Authentication → Users e, no SQL Editor, execute a consulta abaixo substituindo `UUID_DA_CONTA` pelo UUID real:

   ```sql
   insert into private.pdi_owner (singleton, user_id)
   values (true, 'UUID_DA_CONTA')
   on conflict (singleton) do update
   set user_id = excluded.user_id;
   ```

Essa lista de proprietário é privada e garante que nenhuma outra conta autenticada consiga ler os dados deste PDI.

## 2. Configurar a conexão local

1. Em Project Settings → API, copie a Project URL e a chave pública `anon`/`publishable` para [`js/supabase-config.js`](./js/supabase-config.js).
2. Esse arquivo é carregado pelo site e fica visível no navegador/repositório. Use somente a chave pública; nunca coloque nele a `service_role` key, senha ou outro segredo.
3. Execute o site em um servidor local, por exemplo com a extensão Live Server do VS Code. Não abra `index.html` diretamente como `file://`.

A URL e a chave `anon`/`publishable` são usadas pelo cliente web e podem ser vistas no navegador; o acesso aos dados deste PDI é restringido pelo login, pela lista de proprietário e pelas políticas RLS. Nunca use a chave `service_role` no site. Não compartilhe nem publique a senha da conta.

O `index.html` restringe scripts e conexões com uma política CSP e fixa o cliente Supabase com SRI. Se trocar o projeto Supabase, atualize também o domínio permitido em `img-src` e `connect-src` na política.

## 3. Usar o PDI

Entre com a mesma conta do Supabase em cada navegador ou dispositivo. A tela inicial aparece primeiro; role para baixo para acessar o painel. O disco é decorativo. Clique no contador da tela inicial ou do painel para escolher a data final do contrato; ambos usam a mesma data. O objetivo é exibido como texto somente leitura. No painel “Metas”, adicione, edite, conclua ou remova metas; elas são salvas na conta. As respostas em “Melhorias” também são salvas automaticamente. Aguarde a confirmação “Alterações salvas.” antes de fechar ou atualizar a página. Clique em “Adicionar fotos” ou em um espaço vazio do mural para enviar imagens. O objetivo, a data, as metas, as melhorias e as fotos ficam no projeto Supabase e continuam disponíveis após recarregar a página.

O bucket aceita imagens JPEG, PNG, WebP, GIF e AVIF de até 10 MB. O bucket é privado e as imagens são exibidas por URLs assinadas temporárias.

Na tela “Demandas”, crie demandas com checklist: ao concluir todos os itens, a demanda vai para o Backlog; se um check for desmarcado, ela volta para as demandas ativas. A aba “Agenda” mantém uma cópia manual dos compromissos por semana, incluindo horário, participantes, local/link e observações. As abas On-call e Nota diária mantêm seus registros na conta, e a lista de encerramento permanece marcada até você desmarcar cada item.

## Publicar no GitHub Pages

O workflow [pages.yml](./.github/workflows/pages.yml) publica o site ao enviar alterações para `main`. Nas configurações do repositório, defina Pages → Build and deployment → Source como “GitHub Actions”. O endereço publicado aparece na execução do workflow; a conta e os dados continuam protegidos pelo Supabase e pelas políticas RLS.
