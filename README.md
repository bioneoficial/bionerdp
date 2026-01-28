# Teste Técnico - Recomendador de Produtos RD Station

Este projeto é parte do teste técnico para a vaga de desenvolvedor front-end na RD Station. O objetivo principal é implementar a lógica de recomendação de produtos RD Station em uma aplicação web existente.

## Missão

Sua missão é desenvolver a funcionalidade central de recomendação de produtos dentro de uma aplicação React.js pré-existente. Você deverá implementar a lógica que permite aos usuários selecionar suas preferências e funcionalidades desejadas, e então receber recomendações de produtos correspondentes.

## Contexto

Este projeto é parte de uma etapa técnica do processo seletivo para a vaga de desenvolvedor front-end na RD Station. A estrutura básica da aplicação já está construída com React.js para o front-end e utiliza json-server para simular um servidor RESTful com dados de produtos.

Seu foco deve ser na implementação da lógica de recomendação e na integração desta funcionalidade com a interface do usuário existente. A aplicação já possui um layout básico utilizando Tailwind CSS.

## Tecnologias Utilizadas

Este projeto utiliza as seguintes tecnologias principais:

- React.js: Para o desenvolvimento do front-end
- json-server: Para simular um servidor RESTful com dados de produtos
- Tailwind CSS: Para estilização e layout responsivo

## Requisitos Técnicos

### Familiaridade com Tailwind CSS

O layout da aplicação foi desenvolvido utilizando Tailwind CSS. Familiaridade básica com este framework de CSS utilitário será útil para entender e potencialmente modificar o layout existente.

### Versão do Node.js

Este projeto requer Node.js versão 18.3 ou superior. Se você não tem essa versão instalada, siga as instruções abaixo para instalá-la usando `n` ou `nvm`.

#### Usando `n` (Node Version Manager):

1. Instale `n` globalmente (caso ainda não tenha): npm install -g n

2. Instale e use a versão 18.3 do Node.js: n 18.3

#### Usando `nvm` (Node Version Manager):

1. Instale `nvm` (caso ainda não tenha) seguindo as instruções em: https://github.com/nvm-sh/nvm

2. Instale e use a versão 18.3 do Node.js: nvm install 18.3 & nvm use 18.3

Após instalar a versão correta do Node.js, você pode prosseguir com a instalação das dependências do projeto e iniciar o desenvolvimento.

## Foco do Desenvolvimento

Para completar este teste, você deve concentrar-se principalmente em três arquivos específicos:

1. `App.js`: Neste componente, você encontrará o comentário "Dadas atualizações no formulário, necessário atualizar a lista de recomendações". Implemente a lógica necessária para atualizar a lista de recomendações com base nas entradas do usuário.

2. `Form.js`: Este componente contém o comentário "Defina aqui a lógica para atualizar as recomendações e passar para a lista de recomendações". Desenvolva a lógica para processar as entradas do usuário e gerar as recomendações apropriadas.

3. `recommendation.service.js`: Neste arquivo de serviço, você verá o comentário "Crie aqui a lógica para retornar os produtos recomendados." Implemente a lógica de negócios para determinar quais produtos devem ser recomendados com base nos critérios fornecidos.

## Observações Adicionais

- Sinta-se à vontade para implementar melhorias na cobertura de testes e no layout da aplicação, caso tenha tempo adicional.
- O código existente serve como base para sua implementação. Concentre-se em desenvolver a funcionalidade de recomendação de produtos conforme especificado nos requisitos do projeto e nos arquivos mencionados acima.

## Requisitos

- Implementar a lógica de recomendação de produtos com base nas preferências do usuário.
- Utilizar React.js para o desenvolvimento do front-end.
- Consumir a API fornecida pelo json-server para obter os dados dos produtos.
- Seguir as boas práticas de desenvolvimento e organização de código.
- Implementar testes unitários para as funcionalidades desenvolvidas.

## Como Executar

1. Clone o repositório: `git clone <URL_DO_REPOSITORIO>`
2. Instale as dependências: `yarn install`
3. Para instalar o projeto, execute o script `./install.sh` 
4. Inicie a aplicação: `yarn start`

### Scripts Disponíveis

- `start`: Inicia a aplicação React em modo de desenvolvimento.
- `start:frontend`: Inicia apenas a parte frontend da aplicação em modo de desenvolvimento.
- `start:backend`: Inicia apenas a parte backend da aplicação em modo de desenvolvimento.
- `dev`: Inicia simultaneamente a parte frontend e backend da aplicação em modo de desenvolvimento.

## Critérios de Aceite

1. O serviço de recomendação de produtos deve ser capaz de receber as preferências e funcionalidades desejadas do usuário através de um formulário.
2. O serviço deve retornar recomendações de produtos com base nas preferências e funcionalidades selecionadas pelo usuário.
3. Se o tipo de recomendação selecionado for "SingleProduct", o serviço deve retornar apenas um produto que corresponda melhor às preferências e funcionalidades do usuário.
4. Se o tipo de recomendação selecionado for "MultipleProducts", o serviço deve retornar uma lista de produtos que correspondam às preferências e funcionalidades do usuário.
5. Em caso de empate na seleção de produtos com base nas preferências e funcionalidades do usuário, o serviço deve retornar o último produto que atende aos critérios de seleção.
6. O serviço deve ser capaz de lidar com diferentes tipos de preferências e funcionalidades selecionadas pelo usuário.
7. O serviço deve ser modular e facilmente extensível para futuras atualizações e adições de funcionalidades.

Certifique-se de que todos os critérios de aceite são atendidos durante o desenvolvimento do projeto.

## Implementação Realizada

### Algoritmo de Recomendação

A solução implementada utiliza um **sistema de pontuação (scoring)** para determinar quais produtos recomendar:

1. **Cálculo de Score**: Para cada produto, o sistema:
   - Incrementa o score em +1 para cada preferência selecionada que o produto possui
   - Incrementa o score em +1 para cada funcionalidade selecionada que o produto possui

2. **Filtragem**: Produtos com score = 0 são removidos da lista

3. **Modo SingleProduct**:
   - Retorna apenas o produto com maior score
   - Em caso de empate: retorna o **último** produto com o score máximo

4. **Modo MultipleProducts**:
   - Retorna todos os produtos com score > 0
   - Ordenados pela ordem original

### Arquivos Modificados

1. **`frontend/src/services/recommendation.service.js`**
   - Implementação completa do algoritmo de recomendação
   - Lógica de scoring baseada em preferências e funcionalidades
   - Suporte aos modos SingleProduct e MultipleProducts

2. **`frontend/src/App.js`**
   - Gerenciamento do estado de recomendações via `useState`
   - Passagem da função `setRecommendations` para o componente Form

3. **`frontend/src/components/Form/Form.js`**
   - Recebimento da prop `setRecommendations`
   - Chamada ao serviço de recomendação no `handleSubmit`
   - Atualização da lista de recomendações após submissão

### Complexidade do Algoritmo

**Otimizado com Set para lookup O(1)**

- **Tempo**: O(n × (Pp + Pf)), onde:
  - n = número de produtos
  - Pp = tamanho médio do array `preferences` de cada produto
  - Pf = tamanho médio do array `features` de cada produto
  - Lookup em Set é O(1) vs Array.includes() que seria O(p) ou O(f)
  
- **Espaço**: O(p + f + n) onde:
  - O(p + f) para os Sets de preferências e funcionalidades
  - O(n) para armazenar produtos com score

**Melhorias de Performance:**
- ✅ Set.has() O(1) ao invés de Array.includes() O(n)
- ✅ Early returns para evitar processamento desnecessário
- ✅ Loop único para calcular scores
- ✅ useMemo e useCallback para evitar re-computações
- ✅ React.memo em componentes puros
- ✅ Teste de performance: processa 1000 produtos em ~3ms

### Otimizações Avançadas de React

**Hooks Implementados:**
- `useCallback`: Memoização de funções para evitar re-renders
- `useMemo`: Cache de valores computados (listas de preferências/features)
- `useFormReducer`: Custom hook com useReducer para estado complexo
- `useDebounce`: Custom hook para otimizar inputs com delay

**Componentes Otimizados:**
- `React.memo`: Aplicado em Preferences e Features para evitar re-renderizações
- Estados de loading/error para melhor UX
- `LoadingSpinner`: Componente reutilizável

### Testes Implementados

Todos os testes unitários foram mantidos e passam com sucesso:
- ✅ Recomendação SingleProduct com base em preferências (1ms)
- ✅ Recomendações MultipleProducts (1ms)
- ✅ SingleProduct com múltiplos matches (1ms)
- ✅ Resolução de empates (retorna último produto) (1ms)
- ✅ **Teste de Performance**: 1000 produtos processados em ~3ms

## Autor

Desenvolvido por Bione como solução para o Desafio Técnico RD Station

## Licença

Este projeto está licenciado sob a [Licença MIT](LICENSE).
