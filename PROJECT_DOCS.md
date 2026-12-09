# Pizzaria Delivery App - Documentação do Projeto

> **Nota:** Este documento cobre o app **Mobile (Flutter)**. Para o app **Desktop (WPF/C#)**, veja [`Desktop/DESKTOP_PROJECT_DOCS.md`](Desktop/DESKTOP_PROJECT_DOCS.md).

## Visão Geral
Sistema de delivery para pizzaria onde clientes fazem pedidos pelo app e acompanham o status em tempo real, evitando filas de espera.

## Arquitetura do Projeto

### Estrutura de Pastas (lib/)
```
lib/
├── main.dart                 # Ponto de entrada do app
├── core/
│   ├── constants/           # Constantes globais (cores, textos, rotas)
│   ├── theme/               # Tema da aplicação
│   ├── router/              # Configuração de rotas (go_router)
│   └── services/            # Serviços (auth, api, storage)
├── features/
│   ├── auth/                # Feature de autenticação
│   │   ├── data/            # Repositories, datasources
│   │   ├── domain/          # Entities, usecases
│   │   └── presentation/    # Screens, widgets, controllers
│   ├── home/                # Feature home/dashboard
│   │   ├── data/
│   │   ├── domain/
│   │   └── presentation/
│   ├── menu/                # Cardápio de pizzas
│   │   ├── data/
│   │   ├── domain/
│   │   └── presentation/
│   ├── cart/                # Carrinho de compras
│   │   ├── data/
│   │   ├── domain/
│   │   └── presentation/
│   ├── orders/              # Pedidos e rastreamento
│   │   ├── data/
│   │   ├── domain/
│   │   └── presentation/
│   └── profile/             # Perfil do usuário
│       ├── data/
│       ├── domain/
│       └── presentation/
├── shared/
│   ├── widgets/             # Widgets reutilizáveis
│   ├── models/              # Models compartilhados
│   └── utils/               # Helpers, extensions
└── injection.dart           # Dependency injection (get_it)
```

### Padrões de Arquitetura
- **Clean Architecture** com separação em camadas (data, domain, presentation)
- **Feature-first** organization
- **Riverpod** para gerenciamento de estado
- **go_router** para navegação
- **Repository Pattern** para abstração de dados
- **Use Cases** para lógica de negócio

---

## Funcionalidades Principais

### 1. Autenticação (Auth)
- **Login**: Email + Senha
- **Registro**: Nome, Email, Senha, Telefone, Endereço
- **Logout**
- **Persistência de sessão** (SharedPreferences / SecureStorage)
- **Recuperação de senha** (futuro)

### 2. Home / Dashboard
- Boas-vindas personalizada
- Acesso rápido: Cardápio, Meus Pedidos, Perfil
- Promoções em destaque
- Status do último pedido (se houver)

### 3. Cardápio (Menu)
- Listagem de categorias (Pizzas, Bebidas, Sobremesas, etc.)
- Cards de produtos com: imagem, nome, descrição, preço, tempo de preparo
- Filtros por categoria
- Busca por nome
- Personalização de pizza (borda, ingredientes extras, tamanho)

### 4. Carrinho (Cart)
- Adicionar/remover itens
- Alterar quantidade
- Observações por item
- Resumo: subtotal, taxa de entrega, total
- Endereço de entrega (seleção ou novo)
- Forma de pagamento
- Botão "Finalizar Pedido"

### 5. Pedidos (Orders)
- **Lista de pedidos** com status:
  - `PENDING` - Aguardando confirmação
  - `CONFIRMED` - Confirmado pela pizzaria
  - `PREPARING` - Em preparação
  - `BAKING` - No forno
  - `READY` - Pronto para retirada/entrega
  - `OUT_FOR_DELIVERY` - Saiu para entrega
  - `DELIVERED` - Entregue
  - `CANCELLED` - Cancelado
- **Detalhes do pedido**: itens, valores, endereço, forma de pagamento, timeline de status
- **Rastreamento em tempo real** (polling ou WebSocket)
- Notificações de mudança de status
- Histórico de pedidos

### 6. Perfil (Profile)
- Dados pessoais (editar)
- Endereços salvos (CRUD)
- Formas de pagamento salvas
- Histórico de pedidos
- Configurações (notificações, tema)
- Sair da conta

---

## Modelos de Dados

### User
```dart
class User {
  final String id;
  final String name;
  final String email;
  final String phone;
  final List<Address> addresses;
  final DateTime createdAt;
}
```

### Address
```dart
class Address {
  final String id;
  final String label; // "Casa", "Trabalho"
  final String street;
  final String number;
  final String complement;
  final String neighborhood;
  final String city;
  final String state;
  final String zipCode;
  final double latitude;
  final double longitude;
  final bool isDefault;
}
```

### Product (Pizza/Item)
```dart
class Product {
  final String id;
  final String name;
  final String description;
  final String imageUrl;
  final double price;
  final Category category;
  final int prepTimeMinutes;
  final List<CustomizationOption> customizations;
  final bool isAvailable;
}
```

### Category
```dart
enum Category { pizza, drink, dessert, side }
```

### CustomizationOption
```dart
class CustomizationOption {
  final String id;
  final String name; // "Borda", "Tamanho", "Ingredientes extras"
  final List<CustomizationChoice> choices;
  final bool isRequired;
  final bool allowMultiple;
}
```

### CustomizationChoice
```dart
class CustomizationChoice {
  final String id;
  final String name;
  final double additionalPrice;
}
```

### CartItem
```dart
class CartItem {
  final String id;
  final Product product;
  final int quantity;
  final Map<String, String> selectedCustomizations; // optionId -> choiceId
  final String notes;
  final double totalPrice;
}
```

### Order
```dart
class Order {
  final String id;
  final String userId;
  final List<OrderItem> items;
  final Address deliveryAddress;
  final PaymentMethod paymentMethod;
  final OrderStatus status;
  final double subtotal;
  final double deliveryFee;
  final double total;
  final String notes;
  final DateTime createdAt;
  final DateTime? estimatedDeliveryTime;
  final List<StatusTimeline> timeline;
}
```

### OrderItem
```dart
class OrderItem {
  final String id;
  final Product product;
  final int quantity;
  final Map<String, String> customizations;
  final String notes;
  final double unitPrice;
  final double totalPrice;
}
```

### OrderStatus (enum)
```dart
enum OrderStatus {
  pending,
  confirmed,
  preparing,
  baking,
  ready,
  outForDelivery,
  delivered,
  cancelled,
}
```

### StatusTimeline
```dart
class StatusTimeline {
  final OrderStatus status;
  final DateTime timestamp;
  final String? note;
}
```

### PaymentMethod
```dart
enum PaymentMethod { cash, card, pix, wallet }
```

---

## Fluxo de Navegação

### Rotas Públicas (sem auth)
- `/login` - Tela de login
- `/register` - Tela de registro
- `/forgot-password` - Recuperação de senha

### Rotas Protegidas (requer auth)
- `/home` - Dashboard principal
- `/menu` - Cardápio
- `/menu/:category` - Cardápio filtrado por categoria
- `/product/:id` - Detalhes do produto
- `/cart` - Carrinho
- `/checkout` - Finalização do pedido
- `/orders` - Lista de pedidos
- `/orders/:id` - Detalhes do pedido + rastreamento
- `/profile` - Perfil do usuário
- `/profile/addresses` - Gerenciar endereços
- `/profile/addresses/new` - Novo endereço
- `/profile/addresses/:id/edit` - Editar endereço
- `/settings` - Configurações

---

## Gerenciamento de Estado (Riverpod)

### Providers Principais
- `authProvider` - Estado de autenticação (User?, isLoading, error)
- `cartProvider` - Estado do carrinho (List<CartItem>, subtotal, deliveryFee)
- `menuProvider` - Produtos por categoria
- `ordersProvider` - Lista de pedidos do usuário
- `orderTrackingProvider` - Stream de status do pedido ativo
- `addressesProvider` - Endereços salvos
- `themeProvider` - Tema claro/escuro

---

## Dependências Principais (pubspec.yaml)

```yaml
dependencies:
  flutter:
    sdk: flutter
  # State Management
  flutter_riverpod: ^2.5.0
  riverpod_annotation: ^2.3.0
  
  # Navigation
  go_router: ^14.0.0
  
  # Network
  dio: ^5.5.0
  pretty_dio_logger: ^1.3.0
  
  # Storage
  shared_preferences: ^2.2.0
  flutter_secure_storage: ^9.0.0
  
  # JSON Serialization
  json_annotation: ^4.9.0
  freezed_annotation: ^2.4.0
  
  # UI
  cached_network_image: ^3.3.0
  shimmer: ^3.0.0
  flutter_staggered_animations: ^1.1.0
  
  # Utils
  intl: ^0.19.0
  equatable: ^2.0.5
  uuid: ^4.3.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^6.0.0
  riverpod_generator: ^2.4.0
  build_runner: ^2.4.0
  json_serializable: ^6.8.0
  freezed: ^2.5.0
  custom_lint: ^0.6.0
  riverpod_lint: ^2.3.0
```

---

## Convenções de Código

### Naming
- **Arquivos**: snake_case (`login_screen.dart`, `order_repository.dart`)
- **Classes**: PascalCase (`LoginScreen`, `OrderRepository`)
- **Variáveis/Functions**: camelCase (`userName`, `fetchOrders()`)
- **Constantes**: SCREAMING_SNAKE_CASE (`API_BASE_URL`, `DEFAULT_DELIVERY_FEE`)
- **Providers**: camelCase com sufixo `Provider` (`authProvider`, `cartProvider`)

### Commits (Conventional Commits)
```
feat: nova funcionalidade
fix: correção de bug
refactor: refatoração sem mudança de comportamento
style: formatação, ponto e vírgula, etc
docs: documentação
test: testes
chore: tarefas de build, dependências
```

### Branch Strategy
- `main` - Produção
- `develop` - Desenvolvimento
- `feature/*` - Novas features
- `fix/*` - Correções
- `release/*` - Preparação de release

---

## Checklist para Novos Desenvolvedores/Agentes

Ao trabalhar neste projeto, **SEMPRE**:

1. **Leia este arquivo** antes de começar qualquer tarefa
2. **Siga a estrutura de pastas** definida acima
3. **Use Riverpod** para todo gerenciamento de estado
4. **Use go_router** para navegação
5. **Crie Use Cases** para lógica de negócio (não coloque lógica nos widgets)
6. **Use Repository Pattern** para acesso a dados
7. **Escreva testes** para Use Cases e Repositories
8. **Atualize este arquivo** quando:
   - Adicionar nova feature
   - Mudar arquitetura
   - Adicionar dependência importante
   - Mudar convenções
9. **Mantenha consistência visual** com o Design System definido
10. **Trate erros** adequadamente (try/catch, error states na UI)

---

## Design System (Básico)

### Cores Principais
```dart
// Tema Padrão (Laranja Pizzaria)
primaryColor: Color(0xFFFF6B35)      // Laranja principal
primaryVariant: Color(0xFFE85D2E)
secondaryColor: Color(0xFF2D2D2D)    // Cinza escuro
backgroundColor: Color(0xFFFFFFFF)
surfaceColor: Color(0xFFF5F5F5)
errorColor: Color(0xFFDC3545)
successColor: Color(0xFF28A745)
warningColor: Color(0xFFFFC107)
textPrimary: Color(0xFF1A1A1A)
textSecondary: Color(0xFF666666)
```

### Tipografia
- **Headline**: Poppins / Roboto, Bold
- **Body**: Roboto, Regular
- **Button**: Roboto, Medium
- **Caption**: Roboto, Regular, 12sp

### Espaçamento
- Base: 8px
- xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 32px, xxl: 48px

### Border Radius
- sm: 4px, md: 8px, lg: 12px, xl: 16px, full: 999px

---

## Próximos Passos (Roadmap)

### Fase 1 - MVP (Atual)
- [ ] Configurar dependências (Riverpod, go_router, Dio, etc.)
- [ ] Implementar Auth (Login/Register/Logout)
- [ ] Implementar Home básica
- [ ] Implementar Menu/Listagem de produtos
- [ ] Implementar Carrinho
- [ ] Implementar Checkout
- [ ] Implementar Lista de Pedidos + Detalhes
- [ ] Implementar Perfil básico

### Fase 2 - Melhorias
- [ ] Rastreamento em tempo real (WebSocket)
- [ ] Notificações push (Firebase)
- [ ] Pagamento online (Stripe/MercadoPago)
- [ ] Avaliação de pedidos
- [ ] Programa de fidelidade
- [ ] Cupons de desconto

### Fase 3 - Admin (Futuro)
- [ ] Painel administrativo web
- [ ] Gestão de pedidos (cozinha)
- [ ] Gestão de cardápio
- [ ] Relatórios de vendas
- [ ] Gestão de entregadores

---

## Comandos Úteis

```bash
# Instalar dependências
flutter pub get

# Gerar código (freezed, json_serializable, riverpod)
dart run build_runner build --delete-conflicting-outputs

# Watch mode para geração contínua
dart run build_runner watch

# Rodar app
flutter run

# Build release
flutter build apk --release
flutter build ios --release

# Analisar código
flutter analyze

# Rodar testes
flutter test

# Ver dependências desatualizadas
flutter pub outdated
```

---

## Contatos / Referências

- **Projeto**: Pizzaria Delivery App
- **Framework**: Flutter 3.13+
- **Linguagem**: Dart 3.0+
- **Arquitetura**: Clean Architecture + Feature-first
- **Estado**: Riverpod
- **Navegação**: go_router

---

## Histórico de Correções de Bugs (2024-10-24)

### 1. LocaleDataException — Tela Vermelha nos Pedidos
**Problema:** `DateFormat('dd/MM/yyyy HH:mm', 'pt_BR')` lançava `LocaleDataException` porque o locale `pt_BR` não foi inicializado antes do `runApp()`.

**Arquivos:** `lib/main.dart`, `lib/features/orders/presentation/screens/orders_screen.dart`, `lib/features/orders/presentation/screens/order_detail_screen.dart`

**Correção:** Inicialização do locale no `main.dart`:
```dart
import 'package:intl/date_symbol_data_local.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await initDependencies();
  await initializeDateFormatting('pt_BR', null); // Necessário para DateFormat com 'pt_BR'
  runApp(const MeuAplicativo());
}
```

**Padrão estabelecido:** Sempre chamar `initializeDateFormatting('pt_BR', null)` antes de `runApp()` quando usar `intl` com locale brasileiro.

---

### 2. RenderFlex Overflows — Três Telas Afetadas

#### A) Home / Início — Quick Actions (BOTTOM OVERFLOWED 5.3px)
**Problema:** `GridView` com 4 colunas e `childAspectRatio: 0.85` deixava cards muito achatados; textos de 2 linhas ("Meus Pedidos", "Promoções") cortavam.

**Arquivo:** `lib/features/home/presentation/screens/home_screen.dart`

**Correção:** Substituído `GridView` por `ListView` horizontal com largura fixa por card:
```dart
// ANTES
GridView.builder(
  gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
    crossAxisCount: 4,
    childAspectRatio: 1.0,
  ),
)

// DEPOIS
SizedBox(
  height: 100,
  child: ListView.separated(
    scrollDirection: Axis.horizontal,
    itemBuilder: (context, index) => SizedBox(
      width: 80,  // Largura fixa = texto não estoura
      child: _QuickActionCard(action: actions[index]),
    ),
  ),
)
```

**Decisão:** `ListView` horizontal > `GridView` para ações rápidas — melhor UX mobile, scroll natural, textos sempre legíveis.

---

#### B) Cardápio / Menu — Botão "Adicionar ao carrinho" (BOTTOM OVERFLOWED 113px)
**Problema:** `CustomButton` com texto "Adicionar ao carrinho" + ícone em coluna de 110-130px → texto quebrava em 3-4 linhas, letras apareciam sobrepostas ao botão. Nome "Pizza Quatro Queijos" + badge "Indisponível" lado a lado também causava overflow horizontal.

**Arquivo:** `lib/features/menu/presentation/screens/menu_screen.dart`

**Correções:**
1. **Badge "Indisponível" movido para BAIXO do nome** (não mais ao lado):
```dart
Text(product.name, maxLines: 1, overflow: TextOverflow.ellipsis),
if (!product.isAvailable) ...[
  SizedBox(height: 4),
  Container(/* badge menor, fonte 9px */),
],
```

2. **Botão substituído por `IconButton` compacto** (apenas ícone de carrinho):
```dart
SizedBox(width: 70, child: Column(
  children: [
    Text('R$ XX,XX'),
    SizedBox(height: 8),
    IconButton(
      icon: Icon(Icons.add_shopping_cart, size: 28),
      tooltip: 'Adicionar ao carrinho',
      style: IconButton.styleFrom(
        backgroundColor: AppColors.primary.withValues(alpha: 0.1),
      ),
    ),
  ],
))
```

**Decisões:**
- `IconButton` > `CustomButton` em listas — economiza espaço horizontal, sem texto para quebrar
- Badge de status **abaixo** do título (não inline) — nomes longos não competem por largura
- Largura fixa (`width: 70`) na coluna de preço/ação — garante que `Expanded` da coluna de detalhes funcione

---

#### C) Pedidos / Orders — Chips de Info (Faixa Preta/Amarela - BOTTOM OVERFLOWED 37px)
**Problema:** `Row` com 3 `_InfoChip` fixos (`itens` + `preço` + `Entregue dd/MM/yyyy HH:mm`) não quebrava em telas estreitas.

**Arquivo:** `lib/features/orders/presentation/screens/orders_screen.dart`

**Correção:** `Row` → `Wrap` com quebra automática:
```dart
// ANTES
Row(children: [
  _InfoChip(...),
  SizedBox(width: 12),
  _InfoChip(...),
  if (estimatedDelivery != null) ...[
    SizedBox(width: 12),
    _InfoChip(...),
  ],
])

// DEPOIS
Wrap(spacing: 8, runSpacing: 8, children: [
  _InfoChip(...),
  _InfoChip(...),
  if (estimatedDelivery != null) _InfoChip(...),
])
```

**Decisão:** `Wrap` > `Row` para chips dinâmicos — responsivo automático sem media queries.

---

### 3. Limpeza de Código
- Removido import não usado `package:pizza/shared/widgets/custom_button.dart` do `menu_screen.dart`
- Adicionado `maxLines: 1` + `overflow: TextOverflow.ellipsis` no nome do produto no cardápio

---

### Resumo de Padrões Reforçados
| Situação | Padrão Aplicado |
|----------|-----------------|
| Ações rápidas em grid | `ListView` horizontal + `SizedBox(width: fixo)` |
| Botões de ação em cards/lista | `IconButton` com `tooltip` (sem texto) |
| Chips/tags dinâmicos | `Wrap(spacing, runSpacing)` |
| Badge de status + título longo | Badge **abaixo** do título (coluna), não ao lado (linha) |
| Colunas em `Row` com filhos variados | `width` fixo no filho que não deve crescer |
| Textos que podem ser longos | `maxLines` + `overflow: TextOverflow.ellipsis` |
| Locale `pt_BR` com `intl` | `await initializeDateFormatting('pt_BR', null)` no `main()` |

---

*Última atualização: 2024-10-24*
*Este documento deve ser mantido atualizado a cada mudança significativa no projeto.*

---

## Atualizações Recentes - Mobile (2024-11-21 a 2024-11-22)

### Resumo das Mudanças

Esta seção documenta as correções e melhorias implementadas no app mobile (pasta `Mobile/`) para resolver problemas críticos de UX e bugs de runtime.

---

### 1. Carrinho - Atualização Visual + Badge + Animação

#### Problema
Itens adicionados via API não apareciam visualmente no carrinho, mesmo com logs confirmando o sucesso da operação. O carrinho mostrava "vazio" apesar de itens existirem no backend.

#### Causa Raiz
- `CartProvider` usava `FutureProvider` que não recarregava automaticamente após operações
- Transformação da API não incluía campos obrigatórios do `ProductDto` (`categoryId`, `categoryName`, `categoryDisplayName`)
- `LateInitializationError` no `CartNotifier` por uso incorreto de `late final` com `ref.read`

#### Soluções Implementadas

**Arquivos alterados:**
- `Mobile/lib/core/providers/cart_providers.dart`
- `Mobile/lib/data/sources/api/api_service.dart`
- `Mobile/lib/features/menu/presentation/screens/menu_screen.dart`
- `Mobile/lib/features/menu/presentation/screens/product_detail_screen.dart`
- `Mobile/lib/features/cart/presentation/screens/cart_screen.dart`
- `Mobile/lib/core/router/app_router.dart` (badge no BottomNavigationBar)

**Mudanças principais:**

1. **CartProvider → AsyncNotifierProvider** (`cart_providers.dart`)
   ```dart
   class CartNotifier extends AsyncNotifier<CartResponse> {
     CartRepository get _cartRepository => ref.read(cartRepositoryProvider);
     
     @override
     Future<CartResponse> build() async => await _cartRepository.getCart();
     
     Future<void> addItem(AddCartItemRequest request) async {
       state = const AsyncValue.loading();
       try {
         await _cartRepository.addCartItem(request);
         final cart = await _cartRepository.getCart(); // Recarrega após add
         state = AsyncValue.data(cart);
       } catch (e, stackTrace) {
         state = AsyncValue.error(e, stackTrace);
       }
     }
     // ... updateItem, removeItem, clear
   }
   ```

2. **Transformação da API Completa** (`api_service.dart`)
   ```dart
   Map<String, dynamic> _transformCartItem(Map<String, dynamic> item) {
     final product = {
       'id': item['productId'] ?? '',
       'name': item['productName'] ?? '',
       'description': item['productDescription'] ?? '',
       'imageUrl': item['productImageUrl'] ?? '',
       'price': getDouble(item['productPrice'], 0.0),
       'categoryId': 0,                    // NOVO: campo obrigatório
       'categoryName': '',                  // NOVO: campo obrigatório
       'categoryDisplayName': '',           // NOVO: campo obrigatório
       'prepTimeMinutes': getInt(item['prepTimeMinutes'], 0),
       'isAvailable': true,
       'customizationOptions': [],
     };
     // ... resto da transformação
   }
   ```

3. **Badge no Ícone do Carrinho** (`app_router.dart`)
   ```dart
   final cartItemCountProvider = Provider<int>((ref) {
     final cartAsync = ref.watch(cartProvider);
     return cartAsync.when(
       data: (cart) => cart.items.fold(0, (sum, item) => sum + item.quantity),
       loading: () => 0,
       error: (_, __) => 0,
     );
   });
   ```
   - Badge com contagem de itens (soma das quantidades)
   - Só aparece quando count ≥ 1
   - Animação elástica (scale 0→1.2→1.0) ao aparecer/atualizar

4. **Animação "Voando" ao Adicionar ao Carrinho** (`menu_screen.dart`, `product_detail_screen.dart`)
   - Overlay com círculo (cor primária) que voa do botão "+" até o ícone do carrinho no BottomNavigationBar
   - Duração: 800ms com curva `easeOutCubic`
   - Auto-remove após animação
   - Número "1" dentro do círculo durante a animação

5. **Correções de Runtime Errors**
   - `"Using 'ref' when widget unmounted"`: `_ProductCard` mudou de `ConsumerWidget` → `ConsumerStatefulWidget` com checks de `mounted`
   - `"type 'Null' is not a subtype of type 'String'"`: `selectedCustomizationsJson` tornado nullable no model + tratamento no g.dart
   - `"LateInitializationError"`: `late final CartRepository` → getter `CartRepository get _cartRepository`
   - `"type 'Null' is not a subtype of type 'num'"`: Helpers `getDouble()` / `getInt()` para parsing seguro

---

### 2. Checkout - Simplificação + Correção de Overflow

#### Problemas
1. Finalização do pedido demorava muito (aguardava API `/api/v1/cart/checkout`)
2. Dropdown de endereços overflowava horizontalmente (60-69px)

#### Soluções

**1. Order Creation Non-Blocking** (`checkout_screen.dart`)
```dart
Future<void> _handlePlaceOrder(WidgetRef ref, BuildContext context, double total) async {
  // 1. Validação + feedback imediato
  ref.invalidate(cartProvider);      // Limpa carrinho visualmente
  ref.invalidate(ordersProvider);    // Prepara refresh
  
  // 2. Navega IMEDIATAMENTE (sem await)
  context.go(AppRoutes.orders);
  ScaffoldMessenger.of(context).showSnackBar(
    SnackBar(content: Text('Pedido realizado!'), backgroundColor: Colors.green),
  );
  
  // 3. Salva na API em background (fire-and-forget)
  _saveOrderInBackground(ref, request);
}

void _saveOrderInBackground(WidgetRef ref, CreateOrderRequest request) {
  Future.microtask(() async {
    try {
      final orderNotifier = ref.read(orderNotifierProvider.notifier);
      await orderNotifier.createOrder(request);
      ref.invalidate(ordersProvider); // Atualiza lista se sucesso
    } catch (e) {
      debugPrint('Erro ao salvar pedido na API: $e'); // Log apenas
    }
  });
}
```

**2. Address Dropdown Compacto** (`checkout_screen.dart`)
```dart
DropdownButtonFormField<String>(
  isExpanded: true,  // Menu usa largura total
  items: addresses.map((address) {
    final addressText = '${address.street}, ${address.number}...';
    return DropdownMenuItem<String>(
      value: address.id,
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 300),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            // Label + Badge "Padrão" laranja
            Flexible(
              fit: FlexFit.loose,
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(address.label, overflow: TextOverflow.ellipsis),
                  if (address.isDefault) ...[
                    SizedBox(width: 6),
                    Container(
                      padding: EdgeInsets.symmetric(horizontal: 6, vertical: 1),
                      decoration: BoxDecoration(
                        color: AppColors.warning,  // Laranja
                        borderRadius: BorderRadius.circular(4),
                      ),
                      child: Text('Padrão', style: TextStyle(fontSize: 10, color: Colors.white)),
                    ),
                  ],
                ],
              ),
            ),
            SizedBox(width: 8),
            // Endereço com ellipsis
            Flexible(
              fit: FlexFit.loose,
              child: Text(addressText, overflow: TextOverflow.ellipsis, maxLines: 1),
            ),
          ],
        ),
      ),
    );
  }).toList(),
)
```
- Formato: `"Casa [Padrão] - Rua X, 123 - Bairro..."`
- Badge "Padrão" em laranja (AppColors.warning)
- Texto com ellipsis quando excede largura
- `isExpanded: true` no DropdownButtonFormField para largura correta

---

### 3. SnackBar de Sucesso - Duração Reduzida

**Arquivos:** `menu_screen.dart`, `product_detail_screen.dart`

```dart
// ANTES: 2 segundos
duration: const Duration(seconds: 2),

// DEPOIS: 800ms (mesma duração da animação voando)
duration: const Duration(milliseconds: 800),
```
- Feedback visual mais rápido
- Sincronizado com duração da animação "voando"

---

### 4. Build & Deploy

**Status:** ✅ Compila sem erros
```bash
flutter analyze    # 0 errors (apenas infos/warnings de estilo)
flutter build apk --debug  # Sucesso em ~65s
```

**Dispositivo testado:** Samsung SM-A235M (Android)

---

### Resumo dos Arquivos Modificados

| Arquivo | Tipo de Mudança |
|---------|-----------------|
| `cart_providers.dart` | AsyncNotifierProvider, recarga automática, badge count provider |
| `api_service.dart` | Transformação completa com campos ProductDto obrigatórios + helpers numéricos |
| `menu_screen.dart` | ConsumerStatefulWidget, animação voando, SnackBar 800ms |
| `product_detail_screen.dart` | Animação voando, SnackBar 800ms |
| `cart_screen.dart` | Adaptado para novo model (product aninhado), ConsumerWidget |
| `checkout_screen.dart` | Order non-blocking, dropdown compacto com badge + ellipsis |
| `app_router.dart` | Badge animado no BottomNavigationBar |

---

### Padrões Reforçados (Para Futuras Manutenções)

| Situação | Padrão Aplicado |
|----------|-----------------|
| Provider que precisa recarregar após mutação | `AsyncNotifierProvider` com `build()` + métodos que chamam `get` novamente |
| Transformação API ↔ Model com campos faltando | Adicionar campos com defaults no `_transformXxx` (não mudar model) |
| Animações customizadas entre widgets | `Overlay` + `OverlayEntry` com `Future.delayed` para cleanup |
| Badge dinâmico em ícone de navegação | `Provider<int>` derivado do estado + `AnimatedScale` |
| Dropdown com conteúdo variável | `isExpanded: true` + `ConstrainedBox` + `Flexible(fit: FlexFit.loose)` + `TextOverflow.ellipsis` |
| Operações que não devem bloquear UI | `Future.microtask()` para fire-and-forget + invalidate providers imediatamente |
| SnackBar de feedback rápido | `duration: 800ms` (sub-segundo) |

---

*Última atualização desta seção: 2024-11-22*

---

## Atualizações Recentes - Mobile (2024-12-07)

### Resumo das Mudanças

Esta seção documenta as correções e melhorias implementadas no app mobile (pasta `Mobile/`) para resolver problemas críticos de UX, bugs de runtime e implementar funcionalidades de autenticação completas.

---

### 1. Login - Erros Inline + Fallback "Último Acesso"

#### Problemas Resolvidos
1. **Erros genéricos**: Toast único para qualquer erro de login (email inexistente, senha errada, etc.)
2. **"Último acesso" falhava silenciosamente**: Credenciais salvas inválidas (conta excluída, senha alterada) não avisavam o usuário

#### Soluções Implementadas

**Arquivos alterados:**
- `Mobile/lib/features/auth/presentation/screens/login_screen.dart`
- `Mobile/lib/core/providers/auth_providers.dart`
- `Mobile/lib/core/services/auth_service.dart`

**Mudanças principais:**

1. **Erros de validação por campo (Inline Errors)**
   ```dart
   // _fieldErrors map armazena erros do backend por campo
   final Map<String, String> _fieldErrors = {};

   // Validator prioriza erro do backend
   validator: (value) {
     final backendError = _getFieldError('Email');
     if (backendError != null) return backendError;
     // ... validações locais
   }

   // onChanged limpa erro ao digitar
   onChanged: (_) => _clearFieldError('Email'),
   ```
   - Email incorreto → "Email não encontrado" em vermelho sob o campo
   - Senha incorreta → "Senha incorreta" em vermelho sob o campo
   - Erros somem quando usuário começa a digitar

2. **Fallback gracioso do "Último Acesso"**
   ```dart
   Future<void> _handleLastLogin() async {
     // Tenta login com credenciais salvas
     final success = await ref.read(authProvider.notifier).login(...);

     if (!success && mounted) {
       // Limpa credenciais inválidas
       await AuthService.clearLastLogin();

       // Esconde botão "Último acesso"
       setState(() {
         _hasLastLogin = false;
         _lastLoginEmail = null;
       });

       // SnackBar amigável (amarelo, 4s)
       ScaffoldMessenger.of(context).showSnackBar(
         SnackBar(
           content: Text('Sua sessão expirou ou a conta não existe mais. '
                         'Por favor, digite seu email e senha para entrar.'),
           backgroundColor: AppColors.warning,
           duration: Duration(seconds: 4),
         ),
       );
     }
   }
   ```
   - Se login falha: limpa storage, esconde botão, avisa usuário para digitar credenciais

---

### 2. Registro - Formatação Automática de Telefone

#### Problema
Campo de telefone aceitava qualquer caractere, sem formatação visual, causando erros de validação no backend.

#### Solução

**Arquivo alterado:**
- `Mobile/lib/features/auth/presentation/screens/register_screen.dart`

**Mudanças:**

1. **Restrição a dígitos + Formatação automática `(XX) XXXXX-XXXX`**
   ```dart
   inputFormatters: [
     FilteringTextInputFormatter.digitsOnly,  // Só números
     _PhoneNumberFormatter(),                  // Formata visualmente
   ],
   ```

2. **Classe `_PhoneNumberFormatter` (TextInputFormatter)**
   ```dart
   class _PhoneNumberFormatter extends TextInputFormatter {
     @override
     TextEditingValue formatEditUpdate(TextEditingValue oldValue, TextEditingValue newValue) {
       final digits = newValue.text.replaceAll(RegExp(r'[^0-9]'), '');
       if (digits.length > 11) return oldValue; // Limite 11 dígitos

       String formatted = '';
       if (digits.length >= 2) {
         formatted = '(${digits.substring(0, 2)}) ';
         if (digits.length > 2) {
           final rest = digits.substring(2);
           if (rest.length <= 5) {
             formatted += rest;
           } else {
             formatted += '${rest.substring(0, 5)}-${rest.substring(5)}';
           }
         }
       } else if (digits.isNotEmpty) {
         formatted = '($digits';
       }
       return TextEditingValue(text: formatted, selection: TextSelection.collapsed(offset: formatted.length));
     }
   }
   ```
   - Usuário digita só números: `11999999999`
   - App formata automaticamente: `(11) 99999-9999`
   - Envio para API: apenas dígitos (`replaceAll(RegExp(r'[^0-9]'), '')`)

---

### 3. Perfil - Exclusão Real de Conta com Confirmação

#### Problema
Botão "Excluir conta" era apenas placeholder (dialog sem ação real).

#### Solução

**Arquivos alterados:**
- `Mobile/lib/features/profile/presentation/screens/profile_screen.dart`
- `Mobile/lib/core/providers/auth_providers.dart`
- `Mobile/lib/data/repositories/auth_repository.dart` (impl. API)

**Mudanças:**

1. **AuthNotifier.deleteAccount()**
   ```dart
   Future<bool> deleteAccount() async {
     state = const AsyncValue.loading();
     try {
       await _authRepository.deleteAccount(); // Chama API DELETE /api/v1/users/me
       await AuthService.logout();            // Limpa token + user data
       ref.read(currentUserProvider.notifier).clearUser();
       state = const AsyncValue.data(null);
       return true;
     } on ValidationException catch (e, stackTrace) {
       _lastValidationException = e;
       state = AsyncValue.error(e, stackTrace);
       return false;
     } catch (e, stackTrace) {
       state = AsyncValue.error(e, stackTrace);
       return false;
     }
   }
   ```

2. **Dialog de confirmação com ação real**
   ```dart
   void _showDeleteAccountDialog(BuildContext context, WidgetRef ref) {
     showDialog(
       context: context,
       builder: (dialogContext) => AlertDialog(
         title: const Text('Excluir conta'),
         content: const Text(
           'Esta ação é irreversível. Todos os seus dados, '
           'pedidos e endereços serão permanentemente removidos. '
           'Tem certeza que deseja continuar?',
         ),
         actions: [
           TextButton(onPressed: () => Navigator.pop(dialogContext), child: const Text('Cancelar')),
           TextButton(
             onPressed: () async {
               Navigator.pop(dialogContext);
               final success = await ref.read(authProvider.notifier).deleteAccount();
               if (context.mounted) {
                 if (success) {
                   context.go(AppRoutes.login);
                   ScaffoldMessenger.of(context).showSnackBar(
                     const SnackBar(content: Text('Conta excluída com sucesso'), backgroundColor: AppColors.success),
                   );
                 } else {
                   // Mostra erro
                 }
               }
             },
             style: TextButton.styleFrom(foregroundColor: AppColors.error),
             child: const Text('Excluir permanentemente'),
           ),
         ],
       ),
     );
   }
   ```
   - Confirmação clara com aviso de irreversibilidade
   - Chama API real para excluir conta
   - Sucesso: navega para login + SnackBar verde
   - Falha: mostra erro do backend

---

### 4. Auth - Remoção de Auto-Login em Email Duplicado

#### Problema
Ao tentar cadastrar com email já existente, o app fazia login automático (comportamento indesejado).

#### Solução

**Arquivo alterado:**
- `Mobile/lib/core/providers/auth_providers.dart`

**Mudança:**
```dart
// ANTES: register() fazia login automático se email já existisse
// DEPOIS: register() retorna ValidationException com erro "Email já cadastrado"
//         LoginScreen/RegisterScreen mostram erro inline no campo Email
```
- `AuthNotifier.register()` não faz mais login automático
- Retorna `ValidationException` com `fieldErrors['Email'] = 'Email já cadastrado'`
- UI mostra erro vermelho sob o campo Email ("Email já cadastrado")

---

### 5. Router - Redirect Guard para Rotas Protegidas

#### Problema
`redirect` no `GoRouter` estava comentado (TODO), permitindo acesso a rotas protegidas sem autenticação.

#### Solução

**Arquivo alterado:**
- `Mobile/lib/core/router/app_router.dart`

**Implementação:**
```dart
final GoRouter router = GoRouter(
  initialLocation: AppRoutes.login,
  redirect: (context, state) async {
    final authService = context.read<AuthService>();
    final isLoggedIn = await authService.isLoggedIn(); // Verifica token no SecureStorage

    final isLoggingIn = state.matchedLocation == AppRoutes.login;
    final isRegistering = state.matchedLocation == AppRoutes.register;

    // Não logado + tentando acessar rota protegida → Login
    if (!isLoggedIn && !isLoggingIn && !isRegistering) {
      return AppRoutes.login;
    }

    // Logado + tentando acessar login/register → Home
    if (isLoggedIn && (isLoggingIn || isRegistering)) {
      return AppRoutes.home;
    }

    return null; // Sem redirect
  },
  routes: [...],
);
```
- Verifica `AuthService.isLoggedIn()` (token válido no SecureStorage)
- Não autenticado → redireciona para `/login`
- Autenticado em `/login` ou `/register` → redireciona para `/home`

---

### 6. Models - UserDto.addresses com @Default([]) para Null Safety

#### Problema
API retorna `"addresses": null` para usuários sem endereços, causando erro:
```
type 'Null' is not a subtype of type 'List<dynamic>'
```

#### Solução

**Arquivo alterado:**
- `Mobile/lib/data/models/auth_models.dart`

**Mudança:**
```dart
@freezed
abstract class UserDto with _$UserDto {
  const factory UserDto({
    required String id,
    required String name,
    required String email,
    required String phone,
    required DateTime createdAt,
    @Default([]) List<AddressDto> addresses,  // ← Era: required List<AddressDto> addresses
  }) = _UserDto;

  factory UserDto.fromJson(Map<String, dynamic> json) => _$UserDtoFromJson(json);
}
```
- `@Default([])` faz o freezed converter `null` → `[]` automaticamente
- Remove necessidade de `custom fromJson` ou `extension safeAddresses`
- Build runner regenera `.g.dart` e `.freezed.dart` corretamente

---

### 7. Validação Backend - ValidationException Mapeia Erros por Campo

#### Melhoria
`ValidationException` agora parseia formato customizado da API (`success: false, errorMessage: "..."`) e mapeia para campos específicos.

**Arquivo alterado:**
- `Mobile/lib/core/exceptions/validation_exception.dart`

**Mapeamentos implementados:**
| Mensagem API | Campo | Erro Exibido |
|--------------|-------|--------------|
| "email já cadastrado" | Email | "Email já cadastrado" |
| "senha" | Password | "Senha inválida" |
| "nome" | Name | "Nome inválido" |
| "telefone" | Phone | "Telefone inválido" |
| "confirmar" | ConfirmPassword | "Senhas não coincidem" |
| demais | (genérico) | Mensagem original |

---

### Resumo dos Arquivos Modificados (2024-12-07)

| Arquivo | Tipo de Mudança |
|---------|-----------------|
| `login_screen.dart` | Erros inline + fallback último acesso |
| `register_screen.dart` | Phone formatter (digitsOnly + máscara) |
| `profile_screen.dart` | DeleteAccount real + dialog confirmação |
| `auth_providers.dart` | deleteAccount() + remove auto-login duplicado |
| `app_router.dart` | Redirect guard implementado |
| `auth_models.dart` | UserDto.addresses @Default([]) |
| `validation_exception.dart` | Parse formato custom API + field mapping |
| `auth_service.dart` | clearLastLogin(), isLoggedIn() |

---

### Build & Deploy

**Status:** ✅ Compila sem erros
```bash
flutter analyze    # 0 errors
flutter build apk --debug  # Sucesso
```

**Dispositivo testado:** Samsung SM-A235M (Android)

---

### Padrões Reforçados (Para Futuras Manutenções)

| Situação | Padrão Aplicado |
|----------|-----------------|
| Erros de validação backend por campo | `_fieldErrors` map + `validator` prioriza backend + `onChanged` limpa |
| Formatação de input com máscara | `TextInputFormatter` custom + `FilteringTextInputFormatter.digitsOnly` |
| Ações destrutivas irreversíveis | Dialog confirmação explícita + ação real no backend |
| Fallback de credenciais salvas | Limpa storage + esconde UI + SnackBar informativo (warning) |
| Rotas protegidas | `GoRouter.redirect` async com `AuthService.isLoggedIn()` |
| API retorna null para listas | `@Default([])` no freezed (não custom fromJson) |
| Parse erro customizado API | `ValidationException` com mapeamento string → campo |

---

*Última atualização desta seção: 2024-12-07*