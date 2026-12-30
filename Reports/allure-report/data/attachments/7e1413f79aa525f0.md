# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SauceDemoInventory.spec.js >> TC_INV_15 - Handle the FaceBook Window on inventory page 
- Location: tests\SauceDemoInventory.spec.js:129:6

# Error details

```
Error: toHaveText can be only used with Locator object, was called with _Page <ref *1> _Page {
  _events: [Object: null prototype] {
    close: [Function: bound _handle] { listener: [Function (anonymous)] },
    crash: [Function: bound _handle] { listener: [Function (anonymous)] }
  },
  _eventsCount: 2,
  _maxListeners: 0,
  _pendingHandlers: Map(0) {},
  _ignoredHandlers: WeakSet { <items unknown> },
  on: [Function: addListener],
  off: [Function: removeListener],
  _objects: Map(1) {
    'frame@0697551c46d45fd84b0aae28870c3264' => _Frame {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Frame',
      _guid: 'frame@0697551c46d45fd84b0aae28870c3264',
      _parent: [Circular *1],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _eventEmitter: [EventEmitter2],
      _loadStates: [Set],
      _parentFrame: null,
      _url: 'https://www.facebook.com/saucelabs',
      _name: '',
      _detached: false,
      _childFrames: Set(0) {},
      _page: [Circular *1],
      webmcp: [WebMCP2]
    }
  },
  _eventToSubscriptionMapping: Map(8) {
    'console' => 'console',
    'dialog' => 'dialog',
    'dialogclosed' => 'dialogClosed',
    'request' => 'request',
    'response' => 'response',
    'requestfinished' => 'requestFinished',
    'requestfailed' => 'requestFailed',
    'filechooser' => 'fileChooser'
  },
  _wasCollected: false,
  _connection: <ref *2> Connection {
    _events: [Object: null prototype] {},
    _eventsCount: 0,
    _maxListeners: undefined,
    _pendingHandlers: Map(0) {},
    _ignoredHandlers: WeakSet { <items unknown> },
    on: [Function: addListener],
    off: [Function: removeListener],
    _objects: Map(24) {
      '' => [Root],
      'browser-type@c68d50ac86456924a40971f430f9a6aa' => [BrowserType2],
      'browser-type@3b92cd380cc077925f14f856bc68908f' => [BrowserType2],
      'browser-type@e589dc813536c672463ffacac3ef98a8' => [BrowserType2],
      'android@1623591b87f545b68daabac3b2de1978' => [Android2],
      'electron@c75cdfc35f97b3e2ca9b554d91a083a0' => [Electron2],
      'localUtils' => [LocalUtils],
      'Playwright' => [Playwright2],
      'browser@9e97b3d9b6f0490b6546b9fd468d093c' => [Browser2],
      'debugger@e0d204da8c950fdf32070d46d48a1617' => [Debugger2],
      'tracing@780ade66fc19a46fa072159cd90ebc58' => [Tracing2],
      'request-context@a10c97262b75e7ca89327d4a9b752503' => [APIRequestContext2],
      'tracing@6e3795a03a2d9e0ef647532280f189fb' => [Tracing2],
      'browser-context@f0ee3a0d19c191f4f7dca2a2367cd54c' => [_BrowserContext],
      'frame@7941b87008715b03b0a868781a3a1a56' => [_Frame],
      'artifact@c85021a00c60787d2b1195a57e16ce0d' => [Artifact2],
      'page@0025705373b275b4f884b58f4e5f4938' => [_Page],
      'request@1561328f3d9a7b4b7747861089f579ec' => [_Request],
      'response@a96214abf4b402e7c4e50fba3056939a' => [_Response],
      'frame@0697551c46d45fd84b0aae28870c3264' => [_Frame],
      'request@d38ef8b4dd7d52505c61c3aade46b262' => [_Request],
      'response@d066c9f25d2eba6068dbfce6258fd853' => [_Response],
      'artifact@3a66ac620fec8a782e64fc7b34800c38' => [Artifact2],
      'page@c0165077662a798d680641bd9227916f' => [Circular *1]
    },
    onmessage: [Function (anonymous)],
    _nextCallId: [Function (anonymous)],
    _callbacks: Map(0) {},
    _isRemote: false,
    _rawBuffers: true,
    _tracingCount: 2,
    _objectFactories: Map(32) {
      'Android' => [Function: Android],
      'AndroidDevice' => [Function: AndroidDevice],
      'AndroidSocket' => [Function: AndroidSocket],
      'APIRequestContext' => [Function: APIRequestContext],
      'Artifact' => [Function: Artifact],
      'BindingCall' => [Function: BindingCall],
      'Browser' => [Function: Browser],
      'BrowserContext' => [Function: BrowserContext],
      'BrowserType' => [Function: BrowserType],
      'CDPSession' => [Function: CDPSession],
      'Debugger' => [Function: Debugger],
      'Dialog' => [Function: Dialog],
      'Disposable' => [Function: Disposable],
      'Electron' => [Function: Electron],
      'ElectronApplication' => [Function: ElectronApplication],
      'ElementHandle' => [Function: ElementHandle],
      'Frame' => [Function: Frame],
      'JSHandle' => [Function: JSHandle],
      'JsonPipe' => [Function: JsonPipe],
      'LocalUtils' => [Function: LocalUtils],
      'Page' => [Function: Page],
      'Playwright' => [Function: Playwright],
      'Request' => [Function: Request],
      'Response' => [Function: Response],
      'Route' => [Function: Route],
      'Stream' => [Function: Stream],
      'SocksSupport' => [Function: SocksSupport],
      'Tracing' => [Function: Tracing],
      'WebSocket' => [Function: WebSocket],
      'WebSocketRoute' => [Function: WebSocketRoute],
      'Worker' => [Function: Worker],
      'WritableStream' => [Function: WritableStream]
    },
    _instrumentation: {},
    _localUtils: LocalUtils {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Circular *2],
      _type: 'LocalUtils',
      _guid: 'localUtils',
      _parent: [Root],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      devices: [Object]
    },
    _rootObject: Root {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Circular *2],
      _type: 'Root',
      _guid: '',
      _parent: undefined,
      _instrumentation: {},
      _channel: [EventEmitter2],
      _initializer: {}
    },
    headers: [],
    toImpl: [Function (anonymous)]
  },
  _type: 'Page',
  _guid: 'page@c0165077662a798d680641bd9227916f',
  _parent: <ref *3> _BrowserContext {
    _events: [Object: null prototype] {
      close: [Array],
      page: [Function (anonymous)]
    },
    _eventsCount: 2,
    _maxListeners: 0,
    _pendingHandlers: Map(0) {},
    _ignoredHandlers: WeakSet { <items unknown> },
    on: [Function: addListener],
    off: [Function: removeListener],
    _objects: Map(5) {
      'debugger@e0d204da8c950fdf32070d46d48a1617' => [Debugger2],
      'request-context@a10c97262b75e7ca89327d4a9b752503' => [APIRequestContext2],
      'tracing@6e3795a03a2d9e0ef647532280f189fb' => [Tracing2],
      'page@0025705373b275b4f884b58f4e5f4938' => [_Page],
      'page@c0165077662a798d680641bd9227916f' => [Circular *1]
    },
    _eventToSubscriptionMapping: Map(7) {
      'console' => 'console',
      'dialog' => 'dialog',
      'dialogclosed' => 'dialogClosed',
      'request' => 'request',
      'response' => 'response',
      'requestfinished' => 'requestFinished',
      'requestfailed' => 'requestFailed'
    },
    _wasCollected: false,
    _connection: <ref *2> Connection {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      onmessage: [Function (anonymous)],
      _nextCallId: [Function (anonymous)],
      _callbacks: Map(0) {},
      _isRemote: false,
      _rawBuffers: true,
      _tracingCount: 2,
      _objectFactories: [Map],
      _instrumentation: {},
      _localUtils: [LocalUtils],
      _rootObject: [Root],
      headers: [],
      toImpl: [Function (anonymous)]
    },
    _type: 'BrowserContext',
    _guid: 'browser-context@f0ee3a0d19c191f4f7dca2a2367cd54c',
    _parent: Browser2 {
      _events: [Object: null prototype],
      _eventsCount: 1,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Browser',
      _guid: 'browser@9e97b3d9b6f0490b6546b9fd468d093c',
      _parent: [BrowserType2],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _contexts: [Set],
      _isConnected: true,
      _closedPromise: [Promise],
      _shouldCloseConnectionOnClose: false,
      _browserType: [BrowserType2],
      _options: [Object],
      _name: 'chromium',
      _browserName: 'chromium',
      _path: undefined,
      _closeReason: undefined
    },
    _instrumentation: {},
    _logger: undefined,
    _channel: EventEmitter2 {
      _events: [Object: null prototype],
      _eventsCount: 15,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [Circular *3]
    },
    _initializer: {
      debugger: [EventEmitter2],
      requestContext: [EventEmitter2],
      tracing: [EventEmitter2],
      options: [Object]
    },
    _pages: Set(2) { [_Page], [Circular *1] },
    _routes: [],
    _webSocketRoutes: [],
    _browser: Browser2 {
      _events: [Object: null prototype],
      _eventsCount: 1,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Browser',
      _guid: 'browser@9e97b3d9b6f0490b6546b9fd468d093c',
      _parent: [BrowserType2],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _contexts: [Set],
      _isConnected: true,
      _closedPromise: [Promise],
      _shouldCloseConnectionOnClose: false,
      _browserType: [BrowserType2],
      _options: [Object],
      _name: 'chromium',
      _browserName: 'chromium',
      _path: undefined,
      _closeReason: undefined
    },
    _bindings: Map(0) {},
    _timeoutSettings: TimeoutSettings {
      _parent: undefined,
      _defaultTimeout: 5000,
      _defaultNavigationTimeout: 0
    },
    _ownerPage: undefined,
    _forReuse: false,
    _closedPromise: Promise { <pending> },
    _options: {
      noDefaultViewport: false,
      viewport: [Object],
      screen: [Object],
      ignoreHTTPSErrors: false,
      javaScriptEnabled: true,
      bypassCSP: false,
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/160.0.8195.19 Safari/537.36',
      locale: 'en-US',
      offline: false,
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
      colorScheme: 'light',
      reducedMotion: 'no-preference',
      forcedColors: 'none',
      acceptDownloads: 'accept',
      contrast: 'no-preference',
      baseURL: 'https://www.saucedemo.com/',
      recordVideo: [Object],
      locateOnlyVisible: false,
      serviceWorkers: 'allow',
      selectorEngines: [],
      testIdAttributeName: 'data-testid'
    },
    debugger: Debugger2 {
      _events: [Object: null prototype],
      _eventsCount: 1,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Debugger',
      _guid: 'debugger@e0d204da8c950fdf32070d46d48a1617',
      _parent: [Circular *3],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: {},
      _pausedDetails: null
    },
    request: APIRequestContext2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'APIRequestContext',
      _guid: 'request-context@a10c97262b75e7ca89327d4a9b752503',
      _parent: [Circular *3],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _request: undefined,
      tracing: [Tracing2],
      _closeReason: undefined,
      _timeoutSettings: [TimeoutSettings]
    },
    tracing: Tracing2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Tracing',
      _guid: 'tracing@6e3795a03a2d9e0ef647532280f189fb',
      _parent: [Circular *3],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: {},
      _includeSources: true,
      _additionalSources: Set(0) {},
      _isLive: false,
      _tracesDir: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces',
      _stacksId: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces\\62ecae02684bc66a69ea-e34e11c978ae6f37188d.stacks',
      _isTracing: true,
      _harId: undefined,
      _harRecorders: Map(0) {},
      Symbol(kTracingStarted): true
    },
    clock: Clock2 { _browserContext: [Circular *3] },
    credentials: Credentials2 { _browserContext: [Circular *3] },
    _serviceWorkers: Set(0) {},
    _closingStatus: 'none',
    _closeReason: undefined,
    _harRouters: [],
    _onRecorderEventSink: undefined
  },
  _instrumentation: {},
  _logger: undefined,
  _channel: EventEmitter2 {
    _events: [Object: null prototype] {
      screencastFrame: [AsyncFunction (anonymous)],
      bindingCall: [Function (anonymous)],
      close: [Function (anonymous)],
      crash: [Function (anonymous)],
      download: [Function (anonymous)],
      fileChooser: [Function (anonymous)],
      frameAttached: [Function (anonymous)],
      frameDetached: [Function (anonymous)],
      locatorHandlerTriggered: [Function (anonymous)],
      route: [Function (anonymous)],
      webSocketRoute: [Function (anonymous)],
      viewportSizeChanged: [Function (anonymous)],
      webSocket: [Function (anonymous)],
      worker: [Function (anonymous)]
    },
    _eventsCount: 14,
    _maxListeners: undefined,
    _pendingHandlers: Map(0) {},
    _ignoredHandlers: WeakSet { <items unknown> },
    on: [Function: addListener],
    off: [Function: removeListener],
    _object: [Circular *1]
  },
  _initializer: {
    mainFrame: EventEmitter2 {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [_Frame]
    },
    isClosed: false,
    viewportSize: { width: 1280, height: 720 },
    opener: EventEmitter2 {
      _events: [Object: null prototype],
      _eventsCount: 14,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [_Page]
    },
    video: EventEmitter2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [Artifact2]
    }
  },
  _browserContext: <ref *3> _BrowserContext {
    _events: [Object: null prototype] {
      close: [Array],
      page: [Function (anonymous)]
    },
    _eventsCount: 2,
    _maxListeners: 0,
    _pendingHandlers: Map(0) {},
    _ignoredHandlers: WeakSet { <items unknown> },
    on: [Function: addListener],
    off: [Function: removeListener],
    _objects: Map(5) {
      'debugger@e0d204da8c950fdf32070d46d48a1617' => [Debugger2],
      'request-context@a10c97262b75e7ca89327d4a9b752503' => [APIRequestContext2],
      'tracing@6e3795a03a2d9e0ef647532280f189fb' => [Tracing2],
      'page@0025705373b275b4f884b58f4e5f4938' => [_Page],
      'page@c0165077662a798d680641bd9227916f' => [Circular *1]
    },
    _eventToSubscriptionMapping: Map(7) {
      'console' => 'console',
      'dialog' => 'dialog',
      'dialogclosed' => 'dialogClosed',
      'request' => 'request',
      'response' => 'response',
      'requestfinished' => 'requestFinished',
      'requestfailed' => 'requestFailed'
    },
    _wasCollected: false,
    _connection: <ref *2> Connection {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      onmessage: [Function (anonymous)],
      _nextCallId: [Function (anonymous)],
      _callbacks: Map(0) {},
      _isRemote: false,
      _rawBuffers: true,
      _tracingCount: 2,
      _objectFactories: [Map],
      _instrumentation: {},
      _localUtils: [LocalUtils],
      _rootObject: [Root],
      headers: [],
      toImpl: [Function (anonymous)]
    },
    _type: 'BrowserContext',
    _guid: 'browser-context@f0ee3a0d19c191f4f7dca2a2367cd54c',
    _parent: Browser2 {
      _events: [Object: null prototype],
      _eventsCount: 1,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Browser',
      _guid: 'browser@9e97b3d9b6f0490b6546b9fd468d093c',
      _parent: [BrowserType2],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _contexts: [Set],
      _isConnected: true,
      _closedPromise: [Promise],
      _shouldCloseConnectionOnClose: false,
      _browserType: [BrowserType2],
      _options: [Object],
      _name: 'chromium',
      _browserName: 'chromium',
      _path: undefined,
      _closeReason: undefined
    },
    _instrumentation: {},
    _logger: undefined,
    _channel: EventEmitter2 {
      _events: [Object: null prototype],
      _eventsCount: 15,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [Circular *3]
    },
    _initializer: {
      debugger: [EventEmitter2],
      requestContext: [EventEmitter2],
      tracing: [EventEmitter2],
      options: [Object]
    },
    _pages: Set(2) { [_Page], [Circular *1] },
    _routes: [],
    _webSocketRoutes: [],
    _browser: Browser2 {
      _events: [Object: null prototype],
      _eventsCount: 1,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Browser',
      _guid: 'browser@9e97b3d9b6f0490b6546b9fd468d093c',
      _parent: [BrowserType2],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _contexts: [Set],
      _isConnected: true,
      _closedPromise: [Promise],
      _shouldCloseConnectionOnClose: false,
      _browserType: [BrowserType2],
      _options: [Object],
      _name: 'chromium',
      _browserName: 'chromium',
      _path: undefined,
      _closeReason: undefined
    },
    _bindings: Map(0) {},
    _timeoutSettings: TimeoutSettings {
      _parent: undefined,
      _defaultTimeout: 5000,
      _defaultNavigationTimeout: 0
    },
    _ownerPage: undefined,
    _forReuse: false,
    _closedPromise: Promise { <pending> },
    _options: {
      noDefaultViewport: false,
      viewport: [Object],
      screen: [Object],
      ignoreHTTPSErrors: false,
      javaScriptEnabled: true,
      bypassCSP: false,
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/160.0.8195.19 Safari/537.36',
      locale: 'en-US',
      offline: false,
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
      colorScheme: 'light',
      reducedMotion: 'no-preference',
      forcedColors: 'none',
      acceptDownloads: 'accept',
      contrast: 'no-preference',
      baseURL: 'https://www.saucedemo.com/',
      recordVideo: [Object],
      locateOnlyVisible: false,
      serviceWorkers: 'allow',
      selectorEngines: [],
      testIdAttributeName: 'data-testid'
    },
    debugger: Debugger2 {
      _events: [Object: null prototype],
      _eventsCount: 1,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Debugger',
      _guid: 'debugger@e0d204da8c950fdf32070d46d48a1617',
      _parent: [Circular *3],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: {},
      _pausedDetails: null
    },
    request: APIRequestContext2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'APIRequestContext',
      _guid: 'request-context@a10c97262b75e7ca89327d4a9b752503',
      _parent: [Circular *3],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _request: undefined,
      tracing: [Tracing2],
      _closeReason: undefined,
      _timeoutSettings: [TimeoutSettings]
    },
    tracing: Tracing2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Tracing',
      _guid: 'tracing@6e3795a03a2d9e0ef647532280f189fb',
      _parent: [Circular *3],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: {},
      _includeSources: true,
      _additionalSources: Set(0) {},
      _isLive: false,
      _tracesDir: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces',
      _stacksId: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces\\62ecae02684bc66a69ea-e34e11c978ae6f37188d.stacks',
      _isTracing: true,
      _harId: undefined,
      _harRecorders: Map(0) {},
      Symbol(kTracingStarted): true
    },
    clock: Clock2 { _browserContext: [Circular *3] },
    credentials: Credentials2 { _browserContext: [Circular *3] },
    _serviceWorkers: Set(0) {},
    _closingStatus: 'none',
    _closeReason: undefined,
    _harRouters: [],
    _onRecorderEventSink: undefined
  },
  _ownedContext: undefined,
  _apiName: 'Page',
  _mainFrame: <ref *4> _Frame {
    _events: [Object: null prototype] {},
    _eventsCount: 0,
    _maxListeners: 0,
    _pendingHandlers: Map(0) {},
    _ignoredHandlers: WeakSet { <items unknown> },
    on: [Function: addListener],
    off: [Function: removeListener],
    _objects: Map(1) { 'request@d38ef8b4dd7d52505c61c3aade46b262' => [_Request] },
    _eventToSubscriptionMapping: Map(0) {},
    _wasCollected: false,
    _connection: <ref *2> Connection {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      onmessage: [Function (anonymous)],
      _nextCallId: [Function (anonymous)],
      _callbacks: Map(0) {},
      _isRemote: false,
      _rawBuffers: true,
      _tracingCount: 2,
      _objectFactories: [Map],
      _instrumentation: {},
      _localUtils: [LocalUtils],
      _rootObject: [Root],
      headers: [],
      toImpl: [Function (anonymous)]
    },
    _type: 'Frame',
    _guid: 'frame@0697551c46d45fd84b0aae28870c3264',
    _parent: [Circular *1],
    _instrumentation: {},
    _logger: undefined,
    _channel: EventEmitter2 {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [Circular *4]
    },
    _initializer: { url: '', name: '', loadStates: [Array] },
    _eventEmitter: EventEmitter2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener]
    },
    _loadStates: Set(1) { 'commit' },
    _parentFrame: null,
    _url: 'https://www.facebook.com/saucelabs',
    _name: '',
    _detached: false,
    _childFrames: Set(0) {},
    _page: [Circular *1],
    webmcp: WebMCP2 { _frame: [Circular *4] }
  },
  _frames: Set(1) {
    <ref *4> _Frame {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Frame',
      _guid: 'frame@0697551c46d45fd84b0aae28870c3264',
      _parent: [Circular *1],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _eventEmitter: [EventEmitter2],
      _loadStates: [Set],
      _parentFrame: null,
      _url: 'https://www.facebook.com/saucelabs',
      _name: '',
      _detached: false,
      _childFrames: Set(0) {},
      _page: [Circular *1],
      webmcp: [WebMCP2]
    }
  },
  _workers: Set(0) {},
  _closed: false,
  _closedOrCrashedScope: LongStandingScope { _terminatePromises: Map(0) {}, _isClosed: false },
  _viewportSize: { width: 1280, height: 720 },
  _routes: [],
  _webSocketRoutes: [],
  coverage: Coverage {
    _channel: EventEmitter2 {
      _events: [Object: null prototype],
      _eventsCount: 14,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [Circular *1]
    }
  },
  keyboard: Keyboard2 { _page: [Circular *1] },
  mouse: Mouse2 { _page: [Circular *1] },
  request: <ref *5> APIRequestContext2 {
    _events: [Object: null prototype] {},
    _eventsCount: 0,
    _maxListeners: 0,
    _pendingHandlers: Map(0) {},
    _ignoredHandlers: WeakSet { <items unknown> },
    on: [Function: addListener],
    off: [Function: removeListener],
    _objects: Map(1) { 'tracing@780ade66fc19a46fa072159cd90ebc58' => [Tracing2] },
    _eventToSubscriptionMapping: Map(0) {},
    _wasCollected: false,
    _connection: <ref *2> Connection {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      onmessage: [Function (anonymous)],
      _nextCallId: [Function (anonymous)],
      _callbacks: Map(0) {},
      _isRemote: false,
      _rawBuffers: true,
      _tracingCount: 2,
      _objectFactories: [Map],
      _instrumentation: {},
      _localUtils: [LocalUtils],
      _rootObject: [Root],
      headers: [],
      toImpl: [Function (anonymous)]
    },
    _type: 'APIRequestContext',
    _guid: 'request-context@a10c97262b75e7ca89327d4a9b752503',
    _parent: <ref *3> _BrowserContext {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: [Map],
      _wasCollected: false,
      _connection: [Connection],
      _type: 'BrowserContext',
      _guid: 'browser-context@f0ee3a0d19c191f4f7dca2a2367cd54c',
      _parent: [Browser2],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _pages: [Set],
      _routes: [],
      _webSocketRoutes: [],
      _browser: [Browser2],
      _bindings: Map(0) {},
      _timeoutSettings: [TimeoutSettings],
      _ownerPage: undefined,
      _forReuse: false,
      _closedPromise: [Promise],
      _options: [Object],
      debugger: [Debugger2],
      request: [Circular *5],
      tracing: [Tracing2],
      clock: [Clock2],
      credentials: [Credentials2],
      _serviceWorkers: Set(0) {},
      _closingStatus: 'none',
      _closeReason: undefined,
      _harRouters: [],
      _onRecorderEventSink: undefined
    },
    _instrumentation: {},
    _logger: undefined,
    _channel: EventEmitter2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [Circular *5]
    },
    _initializer: { tracing: [EventEmitter2] },
    _request: undefined,
    tracing: Tracing2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Tracing',
      _guid: 'tracing@780ade66fc19a46fa072159cd90ebc58',
      _parent: [Circular *5],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: {},
      _includeSources: true,
      _additionalSources: Set(0) {},
      _isLive: false,
      _tracesDir: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces',
      _stacksId: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces\\62ecae02684bc66a69ea-e34e11c978ae6f37188d-recording1.stacks',
      _isTracing: true,
      _harId: undefined,
      _harRecorders: Map(0) {},
      Symbol(kTracingStarted): true
    },
    _closeReason: undefined,
    _timeoutSettings: TimeoutSettings {
      _parent: undefined,
      _defaultTimeout: 5000,
      _defaultNavigationTimeout: 0
    }
  },
  touchscreen: Touchscreen2 { _page: [Circular *1] },
  clock: <ref *6> Clock2 {
    _browserContext: <ref *3> _BrowserContext {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: [Map],
      _wasCollected: false,
      _connection: [Connection],
      _type: 'BrowserContext',
      _guid: 'browser-context@f0ee3a0d19c191f4f7dca2a2367cd54c',
      _parent: [Browser2],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _pages: [Set],
      _routes: [],
      _webSocketRoutes: [],
      _browser: [Browser2],
      _bindings: Map(0) {},
      _timeoutSettings: [TimeoutSettings],
      _ownerPage: undefined,
      _forReuse: false,
      _closedPromise: [Promise],
      _options: [Object],
      debugger: [Debugger2],
      request: [APIRequestContext2],
      tracing: [Tracing2],
      clock: [Circular *6],
      credentials: [Credentials2],
      _serviceWorkers: Set(0) {},
      _closingStatus: 'none',
      _closeReason: undefined,
      _harRouters: [],
      _onRecorderEventSink: undefined
    }
  },
  screencast: Screencast2 {
    _page: [Circular *1],
    _started: false,
    _savePath: undefined,
    _onFrame: null,
    _artifact: undefined
  },
  localStorage: WebStorage { _page: [Circular *1], _kind: 'local' },
  sessionStorage: WebStorage { _page: [Circular *1], _kind: 'session' },
  webmcp: <ref *7> WebMCP2 {
    _frame: <ref *4> _Frame {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Frame',
      _guid: 'frame@0697551c46d45fd84b0aae28870c3264',
      _parent: [Circular *1],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _eventEmitter: [EventEmitter2],
      _loadStates: [Set],
      _parentFrame: null,
      _url: 'https://www.facebook.com/saucelabs',
      _name: '',
      _detached: false,
      _childFrames: Set(0) {},
      _page: [Circular *1],
      webmcp: [Circular *7]
    }
  },
  _bindings: Map(0) {},
  _timeoutSettings: TimeoutSettings {
    _parent: TimeoutSettings {
      _parent: undefined,
      _defaultTimeout: 5000,
      _defaultNavigationTimeout: 0
    }
  },
  _video: Video {
    _events: [Object: null prototype] {},
    _eventsCount: 0,
    _maxListeners: undefined,
    _pendingHandlers: Map(0) {},
    _ignoredHandlers: WeakSet { <items unknown> },
    on: [Function: addListener],
    off: [Function: removeListener],
    _isRemote: false,
    _artifact: Artifact2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Artifact',
      _guid: 'artifact@3a66ac620fec8a782e64fc7b34800c38',
      _parent: [Browser2],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object]
    }
  },
  _opener: <ref *8> _Page {
    _events: [Object: null prototype] { close: [Function], crash: [Function] },
    _eventsCount: 2,
    _maxListeners: 0,
    _pendingHandlers: Map(1) { 'popup' => Set(0) {} },
    _ignoredHandlers: WeakSet { <items unknown> },
    on: [Function: addListener],
    off: [Function: removeListener],
    _objects: Map(2) {
      'frame@7941b87008715b03b0a868781a3a1a56' => [_Frame],
      'request@1561328f3d9a7b4b7747861089f579ec' => [_Request]
    },
    _eventToSubscriptionMapping: Map(8) {
      'console' => 'console',
      'dialog' => 'dialog',
      'dialogclosed' => 'dialogClosed',
      'request' => 'request',
      'response' => 'response',
      'requestfinished' => 'requestFinished',
      'requestfailed' => 'requestFailed',
      'filechooser' => 'fileChooser'
    },
    _wasCollected: false,
    _connection: <ref *2> Connection {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      onmessage: [Function (anonymous)],
      _nextCallId: [Function (anonymous)],
      _callbacks: Map(0) {},
      _isRemote: false,
      _rawBuffers: true,
      _tracingCount: 2,
      _objectFactories: [Map],
      _instrumentation: {},
      _localUtils: [LocalUtils],
      _rootObject: [Root],
      headers: [],
      toImpl: [Function (anonymous)]
    },
    _type: 'Page',
    _guid: 'page@0025705373b275b4f884b58f4e5f4938',
    _parent: <ref *3> _BrowserContext {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: [Map],
      _wasCollected: false,
      _connection: [Connection],
      _type: 'BrowserContext',
      _guid: 'browser-context@f0ee3a0d19c191f4f7dca2a2367cd54c',
      _parent: [Browser2],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _pages: [Set],
      _routes: [],
      _webSocketRoutes: [],
      _browser: [Browser2],
      _bindings: Map(0) {},
      _timeoutSettings: [TimeoutSettings],
      _ownerPage: undefined,
      _forReuse: false,
      _closedPromise: [Promise],
      _options: [Object],
      debugger: [Debugger2],
      request: [APIRequestContext2],
      tracing: [Tracing2],
      clock: [Clock2],
      credentials: [Credentials2],
      _serviceWorkers: Set(0) {},
      _closingStatus: 'none',
      _closeReason: undefined,
      _harRouters: [],
      _onRecorderEventSink: undefined
    },
    _instrumentation: {},
    _logger: undefined,
    _channel: EventEmitter2 {
      _events: [Object: null prototype],
      _eventsCount: 14,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [Circular *8]
    },
    _initializer: {
      mainFrame: [EventEmitter2],
      isClosed: false,
      viewportSize: [Object],
      video: [EventEmitter2]
    },
    _browserContext: <ref *3> _BrowserContext {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: [Map],
      _wasCollected: false,
      _connection: [Connection],
      _type: 'BrowserContext',
      _guid: 'browser-context@f0ee3a0d19c191f4f7dca2a2367cd54c',
      _parent: [Browser2],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _pages: [Set],
      _routes: [],
      _webSocketRoutes: [],
      _browser: [Browser2],
      _bindings: Map(0) {},
      _timeoutSettings: [TimeoutSettings],
      _ownerPage: undefined,
      _forReuse: false,
      _closedPromise: [Promise],
      _options: [Object],
      debugger: [Debugger2],
      request: [APIRequestContext2],
      tracing: [Tracing2],
      clock: [Clock2],
      credentials: [Credentials2],
      _serviceWorkers: Set(0) {},
      _closingStatus: 'none',
      _closeReason: undefined,
      _harRouters: [],
      _onRecorderEventSink: undefined
    },
    _ownedContext: undefined,
    _apiName: 'Page',
    _mainFrame: _Frame {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Frame',
      _guid: 'frame@7941b87008715b03b0a868781a3a1a56',
      _parent: [Circular *8],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _eventEmitter: [EventEmitter2],
      _loadStates: [Set],
      _parentFrame: null,
      _url: 'https://www.saucedemo.com/inventory.html',
      _name: '',
      _detached: false,
      _childFrames: Set(0) {},
      _page: [Circular *8],
      webmcp: [WebMCP2]
    },
    _frames: Set(1) { [_Frame] },
    _workers: Set(0) {},
    _closed: false,
    _closedOrCrashedScope: LongStandingScope {
      _terminatePromises: Map(0) {},
      _isClosed: false
    },
    _viewportSize: { width: 1280, height: 720 },
    _routes: [],
    _webSocketRoutes: [],
    coverage: Coverage { _channel: [EventEmitter2] },
    keyboard: Keyboard2 { _page: [Circular *8] },
    mouse: Mouse2 { _page: [Circular *8] },
    request: <ref *5> APIRequestContext2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'APIRequestContext',
      _guid: 'request-context@a10c97262b75e7ca89327d4a9b752503',
      _parent: [_BrowserContext],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _request: undefined,
      tracing: [Tracing2],
      _closeReason: undefined,
      _timeoutSettings: [TimeoutSettings]
    },
    touchscreen: Touchscreen2 { _page: [Circular *8] },
    clock: <ref *6> Clock2 { _browserContext: [_BrowserContext] },
    screencast: Screencast2 {
      _page: [Circular *8],
      _started: false,
      _savePath: undefined,
      _onFrame: null,
      _artifact: undefined
    },
    localStorage: WebStorage { _page: [Circular *8], _kind: 'local' },
    sessionStorage: WebStorage { _page: [Circular *8], _kind: 'session' },
    webmcp: WebMCP2 { _frame: [_Frame] },
    _bindings: Map(0) {},
    _timeoutSettings: TimeoutSettings { _parent: [TimeoutSettings] },
    _video: Video {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _isRemote: false,
      _artifact: [Artifact2]
    },
    _opener: null,
    _closeReason: undefined,
    _closeWasCalled: false,
    _harRouters: [],
    _locatorHandlers: Map(0) {},
    _evaluateCallbacks: []
  },
  _closeReason: undefined,
  _closeWasCalled: false,
  _harRouters: [],
  _locatorHandlers: Map(0) {},
  _evaluateCallbacks: []
}
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e10]: Swag Labs
        - button "Cart, empty" [ref=e13]
      - generic [ref=e14]:
        - generic [ref=e15]: Products
        - generic [ref=e17] [cursor=pointer]:
          - generic [ref=e18]: Name (A to Z)
          - combobox "Sort products" [ref=e19]:
            - option "Name (A to Z)" [selected]
            - option "Name (Z to A)"
            - option "Price (low to high)"
            - option "Price (high to low)"
    - main [ref=e20]:
      - generic [ref=e23]:
        - generic [ref=e24]:
          - button "View details for Sauce Labs Backpack" [ref=e26] [cursor=pointer]:
            - img "Sauce Labs Backpack" [ref=e27]
          - generic [ref=e28]:
            - generic [ref=e29]:
              - button "View details for Sauce Labs Backpack" [ref=e30] [cursor=pointer]:
                - generic [ref=e31]: Sauce Labs Backpack
              - generic [ref=e32]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
            - generic [ref=e33]:
              - generic [ref=e34]: $29.99
              - button "Add to cart" [ref=e35] [cursor=pointer]
        - generic [ref=e36]:
          - button "View details for Sauce Labs Bike Light" [ref=e38] [cursor=pointer]:
            - img "Sauce Labs Bike Light" [ref=e39]
          - generic [ref=e40]:
            - generic [ref=e41]:
              - button "View details for Sauce Labs Bike Light" [ref=e42] [cursor=pointer]:
                - generic [ref=e43]: Sauce Labs Bike Light
              - generic [ref=e44]: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.
            - generic [ref=e45]:
              - generic [ref=e46]: $9.99
              - button "Add to cart" [ref=e47] [cursor=pointer]
        - generic [ref=e48]:
          - button "View details for Sauce Labs Bolt T-Shirt" [ref=e50] [cursor=pointer]:
            - img "Sauce Labs Bolt T-Shirt" [ref=e51]
          - generic [ref=e52]:
            - generic [ref=e53]:
              - button "View details for Sauce Labs Bolt T-Shirt" [ref=e54] [cursor=pointer]:
                - generic [ref=e55]: Sauce Labs Bolt T-Shirt
              - generic [ref=e56]: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.
            - generic [ref=e57]:
              - generic [ref=e58]: $15.99
              - button "Add to cart" [ref=e59] [cursor=pointer]
        - generic [ref=e60]:
          - button "View details for Sauce Labs Fleece Jacket" [ref=e62] [cursor=pointer]:
            - img "Sauce Labs Fleece Jacket" [ref=e63]
          - generic [ref=e64]:
            - generic [ref=e65]:
              - button "View details for Sauce Labs Fleece Jacket" [ref=e66] [cursor=pointer]:
                - generic [ref=e67]: Sauce Labs Fleece Jacket
              - generic [ref=e68]: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.
            - generic [ref=e69]:
              - generic [ref=e70]: $49.99
              - button "Add to cart" [ref=e71] [cursor=pointer]
        - generic [ref=e72]:
          - button "View details for Sauce Labs Onesie" [ref=e74] [cursor=pointer]:
            - img "Sauce Labs Onesie" [ref=e75]
          - generic [ref=e76]:
            - generic [ref=e77]:
              - button "View details for Sauce Labs Onesie" [ref=e78] [cursor=pointer]:
                - generic [ref=e79]: Sauce Labs Onesie
              - generic [ref=e80]: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.
            - generic [ref=e81]:
              - generic [ref=e82]: $7.99
              - button "Add to cart" [ref=e83] [cursor=pointer]
        - generic [ref=e84]:
          - button "View details for Test.allTheThings() T-Shirt (Red)" [ref=e86] [cursor=pointer]:
            - img "Test.allTheThings() T-Shirt (Red)" [ref=e87]
          - generic [ref=e88]:
            - generic [ref=e89]:
              - button "View details for Test.allTheThings() T-Shirt (Red)" [ref=e90] [cursor=pointer]:
                - generic [ref=e91]: Test.allTheThings() T-Shirt (Red)
              - generic [ref=e92]: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.
            - generic [ref=e93]:
              - generic [ref=e94]: $15.99
              - button "Add to cart" [ref=e95] [cursor=pointer]
  - contentinfo [ref=e96]:
    - list [ref=e97]:
      - listitem [ref=e98]:
        - link "X" [ref=e99] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e100]:
        - link "Facebook" [active] [ref=e101] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e102]:
        - link "LinkedIn" [ref=e103] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e104]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  111 |       console.log("Verifyed Product Names are:", expectedNames[i]);
  112 | 
  113 | 
  114 |     }
  115 |   }
  116 |   async selectsorting(sortoption) {
  117 |     await this.sortdropdown.selectOption(sortoption);
  118 |   }
  119 | 
  120 | 
  121 |   async verifysorting(sortoption) {
  122 |     const productname = await this.itemName.allTextContents();
  123 |     const prices = await this.itemPrice.allTextContents();
  124 |     const actualprice = prices.map(price => parseFloat(price.replace('$', "")));
  125 |     let expectedprice;
  126 | 
  127 |     let sortname;
  128 |     if (sortoption === OPTIONS.ATOZ) {
  129 |       sortname = [...productname].sort((a, b) => a.localeCompare(b));
  130 |       expect(productname).toEqual(sortname);
  131 |     }
  132 |     else if (sortoption === OPTIONS.ZTOA) {
  133 |       sortname = [...productname].sort((a, b) => b.localeCompare(a));
  134 |       expect(productname).toEqual(sortname);
  135 |     }
  136 |     else if (sortoption === OPTIONS.LOWTOHIGH) {
  137 |       expectedprice = [...actualprice].sort((a, b) => a - b);
  138 |       expect(actualprice).toEqual(expectedprice);
  139 |     }
  140 |     else if (sortoption === OPTIONS.HIGHTOLOW) {
  141 |       expectedprice = [...actualprice].sort((a, b) => b - a);
  142 |       expect(actualprice).toEqual(expectedprice);
  143 |     }
  144 | 
  145 | 
  146 |   }
  147 | 
  148 | 
  149 |   async sortedproduct() {
  150 |     const sortproductname = await this.itemName.allTextContents();
  151 |     return sortproductname;
  152 | 
  153 |   }
  154 |   async sortedproductprice() {
  155 |     const prices = await this.itemPrice.allTextContents();
  156 |     return prices;
  157 |   }
  158 | 
  159 |   async removeproduct(productname) {
  160 |     const product = slugify(productname);
  161 |     const remove = await this.page.locator(`#remove-${product}`);
  162 |     await remove.click();
  163 |   }
  164 | 
  165 |   async clickproductname(productname) {
  166 | 
  167 |     const product = await (this.itemName).filter({ hasText: productname });
  168 |     await product.click();
  169 |     await this.waitforpage();
  170 |     await expect(this.page).toHaveURL(/inventory-item.html/);
  171 |     await expect(this.page.locator('.inventory_details_name')).toBeVisible();
  172 |     await expect(this.page.locator('.inventory_details_price')).toBeVisible();
  173 |     await expect(this.page.locator('//div[@data-test="inventory-item-desc"]')).toBeVisible();
  174 |     await expect(this.page.locator('#add-to-cart')).toBeVisible();
  175 | 
  176 |   }
  177 | 
  178 |   async HandleXwindow() {
  179 | 
  180 |     const [popup] = await Promise.all([
  181 |       this.page.waitForEvent("popup"),
  182 |       this.socialX.click()
  183 | 
  184 |     ]);
  185 | 
  186 |     console.log("Popup capture successfully");
  187 |     console.log("Total Windows are:", this.page.context().pages().length);
  188 |     await expect(popup).toHaveURL(/saucelabs/);
  189 | 
  190 |   }
  191 | 
  192 |   async HandleLNwindow() {
  193 |     const [popup] = await Promise.all([
  194 |       this.page.waitForEvent("popup"),
  195 |       this.linkedIN.click()
  196 |     ]);
  197 | 
  198 |     console.log("Popup caputre successfully");
  199 |     console.log("Total windows are:", this.page.context().pages().length);
  200 |     await expect(popup).toHaveURL(/linkedin/);
  201 |   }
  202 | 
  203 |   async HandleFacebookWindow() {
  204 |     const [popup] = await Promise.all([
  205 |       this.page.waitForEvent("popup"),
  206 |       this.facebook.click()
  207 |     ]);
  208 |     console.log("Popup capture successfully");
  209 |     console.log("Total Windows are:", this.page.context().pages().length);
  210 |     await expect(popup).toHaveURL(/facebook/);
> 211 |     await expect(popup).toHaveText("Facebook");
      |                         ^ Error: toHaveText can be only used with Locator object, was called with _Page <ref *1> _Page {
  212 |   }
  213 | 
  214 | }
  215 | 
  216 | 
  217 | 
  218 | export { Inventory };
  219 | 
```