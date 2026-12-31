# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkouttest.spec.js >> TC_CHECKOUT_RANDOM_06
- Location: tests\checkouttest.spec.js:62:6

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
  _objects: Map(2) {
    'frame@f150e55b603682f0b7c76a36439566e0' => _Frame {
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
      _guid: 'frame@f150e55b603682f0b7c76a36439566e0',
      _parent: [Circular *1],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _eventEmitter: [EventEmitter2],
      _loadStates: [Set],
      _parentFrame: null,
      _url: 'https://www.saucedemo.com/checkout-complete.html',
      _name: '',
      _detached: false,
      _childFrames: Set(0) {},
      _page: [Circular *1],
      webmcp: [WebMCP2]
    },
    'request@b175bbe3bd92cd589b0d1590a9d1e3b3' => _Request {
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
      _type: 'Request',
      _guid: 'request@b175bbe3bd92cd589b0d1590a9d1e3b3',
      _parent: [Circular *1],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _redirectedFrom: null,
      _redirectedTo: null,
      _failureText: null,
      _response: [_Response],
      _provisionalHeaders: [_RawHeaders],
      _actualHeadersPromise: undefined,
      _timing: [Object],
      _fallbackOverrides: {}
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
    _objects: Map(19) {
      '' => [Root],
      'browser-type@38282bd59f7f460ce46fe443c50d609f' => [BrowserType2],
      'browser-type@e673ad9e151a96cda0dc8cfda8571aba' => [BrowserType2],
      'browser-type@9583ef518306957aed4c5cd36e030ede' => [BrowserType2],
      'android@06e9521952ecdb3a277453bcb84e3990' => [Android2],
      'electron@0bcaf9fac4747927172258ee1ccec711' => [Electron2],
      'localUtils' => [LocalUtils],
      'Playwright' => [Playwright2],
      'browser@0737eecafdb59ee2fae6ae3a120c8840' => [Browser2],
      'debugger@8a000159ef9d7b762e0db26a9ec8a2ec' => [Debugger2],
      'tracing@e210decbebdd5f72b2528ea38842399a' => [Tracing2],
      'request-context@db204427a2924175e0cd150c01ba1aef' => [APIRequestContext2],
      'tracing@a538bb55a4a3c6db7ba20c369d93d142' => [Tracing2],
      'browser-context@7c131b2b9f17b2fffba7425cd1d30ad4' => [_BrowserContext],
      'frame@f150e55b603682f0b7c76a36439566e0' => [_Frame],
      'artifact@2b440ba731c5b2a297a79ff015d26818' => [Artifact2],
      'page@3e381d444d0f5d6af969224aedd8d7fe' => [Circular *1],
      'request@b175bbe3bd92cd589b0d1590a9d1e3b3' => [_Request],
      'response@384315943b1ac2c03168b66624825157' => [_Response]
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
  _guid: 'page@3e381d444d0f5d6af969224aedd8d7fe',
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
    _objects: Map(4) {
      'debugger@8a000159ef9d7b762e0db26a9ec8a2ec' => [Debugger2],
      'request-context@db204427a2924175e0cd150c01ba1aef' => [APIRequestContext2],
      'tracing@a538bb55a4a3c6db7ba20c369d93d142' => [Tracing2],
      'page@3e381d444d0f5d6af969224aedd8d7fe' => [Circular *1]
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
    _guid: 'browser-context@7c131b2b9f17b2fffba7425cd1d30ad4',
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
      _guid: 'browser@0737eecafdb59ee2fae6ae3a120c8840',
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
    _pages: Set(1) { [Circular *1] },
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
      _guid: 'browser@0737eecafdb59ee2fae6ae3a120c8840',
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
      _guid: 'debugger@8a000159ef9d7b762e0db26a9ec8a2ec',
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
      _guid: 'request-context@db204427a2924175e0cd150c01ba1aef',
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
      _guid: 'tracing@a538bb55a4a3c6db7ba20c369d93d142',
      _parent: [Circular *3],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: {},
      _includeSources: true,
      _additionalSources: Set(0) {},
      _isLive: false,
      _tracesDir: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces',
      _stacksId: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces\\d1ab3af14bbe640cf37d-9b0ac17b261e9bfa72f6.stacks',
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
    _objects: Map(4) {
      'debugger@8a000159ef9d7b762e0db26a9ec8a2ec' => [Debugger2],
      'request-context@db204427a2924175e0cd150c01ba1aef' => [APIRequestContext2],
      'tracing@a538bb55a4a3c6db7ba20c369d93d142' => [Tracing2],
      'page@3e381d444d0f5d6af969224aedd8d7fe' => [Circular *1]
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
    _guid: 'browser-context@7c131b2b9f17b2fffba7425cd1d30ad4',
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
      _guid: 'browser@0737eecafdb59ee2fae6ae3a120c8840',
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
    _pages: Set(1) { [Circular *1] },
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
      _guid: 'browser@0737eecafdb59ee2fae6ae3a120c8840',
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
      _guid: 'debugger@8a000159ef9d7b762e0db26a9ec8a2ec',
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
      _guid: 'request-context@db204427a2924175e0cd150c01ba1aef',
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
      _guid: 'tracing@a538bb55a4a3c6db7ba20c369d93d142',
      _parent: [Circular *3],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: {},
      _includeSources: true,
      _additionalSources: Set(0) {},
      _isLive: false,
      _tracesDir: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces',
      _stacksId: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces\\d1ab3af14bbe640cf37d-9b0ac17b261e9bfa72f6.stacks',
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
    _objects: Map(0) {},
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
    _guid: 'frame@f150e55b603682f0b7c76a36439566e0',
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
    _initializer: { url: 'about:blank', name: '', loadStates: [Array] },
    _eventEmitter: EventEmitter2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener]
    },
    _loadStates: Set(3) { 'commit', 'domcontentloaded', 'load' },
    _parentFrame: null,
    _url: 'https://www.saucedemo.com/checkout-complete.html',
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
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Frame',
      _guid: 'frame@f150e55b603682f0b7c76a36439566e0',
      _parent: [Circular *1],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _eventEmitter: [EventEmitter2],
      _loadStates: [Set],
      _parentFrame: null,
      _url: 'https://www.saucedemo.com/checkout-complete.html',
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
    _objects: Map(1) { 'tracing@e210decbebdd5f72b2528ea38842399a' => [Tracing2] },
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
    _guid: 'request-context@db204427a2924175e0cd150c01ba1aef',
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
      _guid: 'browser-context@7c131b2b9f17b2fffba7425cd1d30ad4',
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
      _guid: 'tracing@e210decbebdd5f72b2528ea38842399a',
      _parent: [Circular *5],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: {},
      _includeSources: true,
      _additionalSources: Set(0) {},
      _isLive: false,
      _tracesDir: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces',
      _stacksId: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces\\d1ab3af14bbe640cf37d-9b0ac17b261e9bfa72f6-recording1.stacks',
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
      _guid: 'browser-context@7c131b2b9f17b2fffba7425cd1d30ad4',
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
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Frame',
      _guid: 'frame@f150e55b603682f0b7c76a36439566e0',
      _parent: [Circular *1],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _eventEmitter: [EventEmitter2],
      _loadStates: [Set],
      _parentFrame: null,
      _url: 'https://www.saucedemo.com/checkout-complete.html',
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
      _guid: 'artifact@2b440ba731c5b2a297a79ff015d26818',
      _parent: [Browser2],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object]
    }
  },
  _opener: null,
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
      - generic [ref=e14]: "Checkout: Complete!"
    - main [ref=e16]:
      - img "Pony Express" [ref=e17]
      - heading "Thank you for your order!" [level=2] [ref=e18]
      - generic [ref=e19]: Your order has been dispatched, and will arrive just as fast as the pony can get there!
      - generic [ref=e20]:
        - button "Back Home" [ref=e21] [cursor=pointer]
        - button "Generate PDF order" [ref=e22] [cursor=pointer]
  - contentinfo [ref=e23]:
    - list [ref=e24]:
      - listitem [ref=e25]:
        - link "X" [ref=e26] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e27]:
        - link "Facebook" [ref=e28] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e29]:
        - link "LinkedIn" [ref=e30] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e31]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import { test, expect } from "../Fixture/loginFixture.js";
  2  | import { Inventory } from "../Pages/SauceDemopages/InventoryPage.js";
  3  | import { Cart } from "../Pages/SauceDemopages/CartPage.js";
  4  | import { Checkout } from "../Pages/SauceDemopages/CheckoutPage.js";
  5  | import { MESSAGES, ROUTES } from "../utils/constant.js";
  6  | import { RandomData } from "../utils/randomdata.js";
  7  | 
  8  | test("TC_CHECKOUT_01 — Complete order with valid customer info @smoke", async ({ loginpage, inventory, cart, checkout }) => {
  9  |     await inventory.addtoCart("Sauce Labs Backpack");
  10 |     await inventory.cartpageLink();
  11 |     await cart.clickCheckout();
  12 |     await checkout.customerDetail("John", "Doe", "12345");
  13 |     await checkout.validatetitle();
  14 |     await checkout.continueButton();
  15 |     await checkout.verifycheckouttitle();
  16 | 
  17 | 
  18 | })
  19 | 
  20 | test("TC_CHECKOUT_SUMMARY_02 — Order summary total = subtotal + tax", async ({ loginpage, inventory, cart, checkout }) => {
  21 | 
  22 |     await inventory.addtoCart("Sauce Labs Backpack");
  23 |     await inventory.cartpageLink();
  24 |     await cart.clickCheckout();
  25 |     await checkout.customerDetail("John", "Doe", "12345");
  26 |     await checkout.continueButton();
  27 |     await checkout.readitemTotal();
  28 | })
  29 | 
  30 | test("TC_CHECKOUT_CANCEL_03 — Cancel on info step returns to cart", async ({ loginpage, inventory, cart, checkout }) => {
  31 |     await inventory.addtoCart("Sauce Labs Backpack");
  32 |     await inventory.cartpageLink();
  33 |     await cart.clickCheckout();
  34 |     await checkout.cancelButton();
  35 |     await cart.validatetitle();
  36 | })
  37 | 
  38 | test("TC_CHECKOUT_BACKHOME_04", async ({ loginpage, inventory, cart, checkout }) => {
  39 |     await inventory.addtoCart("Sauce Labs Backpack");
  40 |     await inventory.cartpageLink();
  41 |     await cart.clickCheckout();
  42 |     await checkout.customerDetail("John", "Doe", "12345");
  43 |     await checkout.continueButton();
  44 |     await checkout.fineshButton();
  45 |     await checkout.clickBackHome();
  46 |     await inventory.verifyINVtitle();
  47 |     await inventory.cartProductCount("0");
  48 | })
  49 | 
  50 | 
  51 | test("TC_CHECKOUT_CONFIRM_TEXT_05", async ({ loginpage, inventory, cart, checkout }) => {
  52 |     await inventory.addtoCart("Sauce Labs Backpack");
  53 |     await inventory.cartpageLink();
  54 |     await cart.clickCheckout();
  55 |     await checkout.customerDetail("John", "Doe", "12345");
  56 |     await checkout.continueButton();
  57 |     await checkout.fineshButton();
  58 |     await checkout.ConfirmText();
  59 | 
  60 | })
  61 | 
  62 | test.only("TC_CHECKOUT_RANDOM_06", async ({ loginpage, inventory, cart, checkout, page }) => {
  63 |     const user = RandomData.getUserData();
  64 |     console.log(user);
  65 |     await inventory.addtoCart("Sauce Labs Backpack");
  66 |     await inventory.cartpageLink();
  67 |     await cart.clickCheckout();
  68 |     await checkout.customerDetail(user.name, user.lastname, user.zipcode);
  69 |     await checkout.continueButton();
  70 |     await checkout.fineshButton();
> 71 |     await expect(page).toHaveText(MESSAGES.ORDER_PLACED);
     |                        ^ Error: toHaveText can be only used with Locator object, was called with _Page <ref *1> _Page {
  72 | 
  73 | 
  74 | 
  75 | })
  76 | 
  77 | 
  78 | 
  79 | 
```