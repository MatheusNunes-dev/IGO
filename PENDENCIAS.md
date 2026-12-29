# Pendências antes da publicação

Pesquisa feita em 26/12/2026. O site atual não pôde ser analisado: o domínio igoimplantesdentarios.com.br está registrado em nome da clínica, mas não aponta para nenhum servidor. As informações vieram do briefing, do Google Maps, do Instagram, do Facebook e de uma reportagem.

## Obrigatório para publicar
- [ ] **Inscrição da clínica (pessoa jurídica) no CRO-PR.** Exigida pelo art. 43 do Código de Ética Odontológica. Campo `clinicRegistration` em `src/config/site.ts`.
- [ ] **Especialidade do Dr. Fabiano U. Guskuma.** A clínica divulga "Implantodontista, CRO 21.654 PR". Conferir no CRO-PR se a especialidade está registrada; se não estiver, retirar "implantodontista" (arts. 43 e 44).
- [ ] **WhatsApp.** O site usa (41) 3359-4884, o mesmo do link do Instagram. O Google Maps leva a outro número, 55 41 8782-2650. Confirmar o correto e atualizar o Maps.
- [ ] **Sedação consciente.** Divulgada pela clínica no Facebook e no Instagram. Confirmar quem realiza, a habilitação e a estrutura. Sem confirmação, remover o item de `src/data/treatments.ts` e as menções na página de implantes.
- [ ] **Política de privacidade:** razão social, CNPJ e contato do encarregado de dados, com revisão jurídica.
- [ ] **Revisão do conteúdo clínico** pelo responsável técnico.
- [ ] **Domínio final.** Depois, configurar as variáveis de ambiente (ver README).

## Informações
- [ ] Horários de atendimento. O Google mostra apenas abertura às 8h30 na segunda e sábado fechado. Campo `hours`.
- [ ] Demais profissionais: nome completo, CRO, área e autorização de imagem.
- [ ] Outros tratamentos oferecidos (reabilitação oral, estética, prevenção). Não foram publicados por falta de confirmação.
- [ ] Nota 5,0 e 364 avaliações: a nota foi vista no Google; a quantidade veio do briefing. Atualizar na publicação.
- [ ] História do instituto e falas dos fundadores: vêm do VR News, 03/03/2023. Confirmar se ainda representam a clínica. A reportagem cita também uma unidade em São José dos Pinhais, que o site não menciona.
- [ ] Os temas das avaliações vieram do briefing. Depoimentos individuais só com autorização por escrito.
- [ ] Não usados por falta de comprovação: "10.328 sorrisos devolvidos", "6 mil pacientes", "mais de 15 anos de experiência", "implantes dormindo", formação na UNESP.
- [ ] Acessibilidade: o Google informa entrada e banheiro acessíveis para cadeira de rodas. Se confirmado, vale incluir em Contato.

## Imagens
- [ ] Logotipo em vetor original. O atual foi redesenhado a partir da imagem pública.
- [ ] Confirmar se o muro da entrada continua azul: o texto da estrutura diz "Procure o muro azul", com base na foto de 2022.
- [ ] **Autorização da fachada.** A foto (`facade.jpg`) vem do perfil da clínica no Google Maps, de jun/2022. Obter autorização por escrito, ou uma foto atual, antes de publicar.
- [ ] Fotos reais: recepção, consultório, equipamentos, atendimento e retrato do Dr. Fabiano. A galeria da estrutura hoje mostra só a fachada: ao chegar as fotos internas, incluir em `Structure.tsx`.
- [ ] Trocar as fotos ilustrativas (banco Burst, uso comercial livre), a começar pela do topo da página inicial.
