# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cartpage.spec.js >> TC_CART_03 — Cart page title is correct
- Location: tests\cartpage.spec.js:27:6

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
    'frame@d2d36fe758fc15606bad63dccc5a09c6' => _Frame {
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
      _guid: 'frame@d2d36fe758fc15606bad63dccc5a09c6',
      _parent: [Circular *1],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _eventEmitter: [EventEmitter2],
      _loadStates: [Set],
      _parentFrame: null,
      _url: 'https://www.saucedemo.com/cart.html',
      _name: '',
      _detached: false,
      _childFrames: Set(0) {},
      _page: [Circular *1],
      webmcp: [WebMCP2]
    },
    'request@436a69f7952c57de9eeaff17b47e275e' => _Request {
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
      _guid: 'request@436a69f7952c57de9eeaff17b47e275e',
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
      'browser-type@7d7ca2cc654f9a152fed5afb21222a6d' => [BrowserType2],
      'browser-type@059a0d9f1b8a97bc91707d12f100d82e' => [BrowserType2],
      'browser-type@76defb70c36abf1fb5c9134eae167176' => [BrowserType2],
      'android@f4748ed02d9e45a29de6d25dac67124e' => [Android2],
      'electron@6d361f301108b390bc1a0ba00046da41' => [Electron2],
      'localUtils' => [LocalUtils],
      'Playwright' => [Playwright2],
      'browser@cba1274f367cce6e142e17f0f81c117b' => [Browser2],
      'debugger@06e1aa57883d55b1adb8ea1ca146534b' => [Debugger2],
      'tracing@e1dc206592ab7123e55d2b8dfa06768a' => [Tracing2],
      'request-context@412813abb7a752c50d5a264bf2c906ff' => [APIRequestContext2],
      'tracing@7ca3edcec6c536b649dbcd2ecbb49ed1' => [Tracing2],
      'browser-context@8271a77bd967182eaec4171f68e20f59' => [_BrowserContext],
      'frame@d2d36fe758fc15606bad63dccc5a09c6' => [_Frame],
      'artifact@580afa51e9c1904b105a2b44b03ea3f4' => [Artifact2],
      'page@b5758229cbaef9881d2c4d4f841edf2f' => [Circular *1],
      'request@436a69f7952c57de9eeaff17b47e275e' => [_Request],
      'response@59ea6e176c852e82c9ffe27d5a4983a1' => [_Response]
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
  _guid: 'page@b5758229cbaef9881d2c4d4f841edf2f',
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
      'debugger@06e1aa57883d55b1adb8ea1ca146534b' => [Debugger2],
      'request-context@412813abb7a752c50d5a264bf2c906ff' => [APIRequestContext2],
      'tracing@7ca3edcec6c536b649dbcd2ecbb49ed1' => [Tracing2],
      'page@b5758229cbaef9881d2c4d4f841edf2f' => [Circular *1]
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
    _guid: 'browser-context@8271a77bd967182eaec4171f68e20f59',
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
      _guid: 'browser@cba1274f367cce6e142e17f0f81c117b',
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
      _guid: 'browser@cba1274f367cce6e142e17f0f81c117b',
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
      _guid: 'debugger@06e1aa57883d55b1adb8ea1ca146534b',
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
      _guid: 'request-context@412813abb7a752c50d5a264bf2c906ff',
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
      _guid: 'tracing@7ca3edcec6c536b649dbcd2ecbb49ed1',
      _parent: [Circular *3],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: {},
      _includeSources: true,
      _additionalSources: Set(0) {},
      _isLive: false,
      _tracesDir: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces',
      _stacksId: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces\\46a426bc59b395473563-f7b7a0df470a9aacf261.stacks',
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
      'debugger@06e1aa57883d55b1adb8ea1ca146534b' => [Debugger2],
      'request-context@412813abb7a752c50d5a264bf2c906ff' => [APIRequestContext2],
      'tracing@7ca3edcec6c536b649dbcd2ecbb49ed1' => [Tracing2],
      'page@b5758229cbaef9881d2c4d4f841edf2f' => [Circular *1]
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
    _guid: 'browser-context@8271a77bd967182eaec4171f68e20f59',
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
      _guid: 'browser@cba1274f367cce6e142e17f0f81c117b',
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
      _guid: 'browser@cba1274f367cce6e142e17f0f81c117b',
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
      _guid: 'debugger@06e1aa57883d55b1adb8ea1ca146534b',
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
      _guid: 'request-context@412813abb7a752c50d5a264bf2c906ff',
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
      _guid: 'tracing@7ca3edcec6c536b649dbcd2ecbb49ed1',
      _parent: [Circular *3],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: {},
      _includeSources: true,
      _additionalSources: Set(0) {},
      _isLive: false,
      _tracesDir: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces',
      _stacksId: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces\\46a426bc59b395473563-f7b7a0df470a9aacf261.stacks',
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
    _guid: 'frame@d2d36fe758fc15606bad63dccc5a09c6',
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
    _url: 'https://www.saucedemo.com/cart.html',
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
      _guid: 'frame@d2d36fe758fc15606bad63dccc5a09c6',
      _parent: [Circular *1],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _eventEmitter: [EventEmitter2],
      _loadStates: [Set],
      _parentFrame: null,
      _url: 'https://www.saucedemo.com/cart.html',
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
    _objects: Map(1) { 'tracing@e1dc206592ab7123e55d2b8dfa06768a' => [Tracing2] },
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
    _guid: 'request-context@412813abb7a752c50d5a264bf2c906ff',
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
      _guid: 'browser-context@8271a77bd967182eaec4171f68e20f59',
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
      _guid: 'tracing@e1dc206592ab7123e55d2b8dfa06768a',
      _parent: [Circular *5],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: {},
      _includeSources: true,
      _additionalSources: Set(0) {},
      _isLive: false,
      _tracesDir: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces',
      _stacksId: 'C:\\Users\\jadha\\Automation Testing Framework 5th sept\\test-results\\.playwright-artifacts-0\\traces\\46a426bc59b395473563-f7b7a0df470a9aacf261-recording1.stacks',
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
      _guid: 'browser-context@8271a77bd967182eaec4171f68e20f59',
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
      _guid: 'frame@d2d36fe758fc15606bad63dccc5a09c6',
      _parent: [Circular *1],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _eventEmitter: [EventEmitter2],
      _loadStates: [Set],
      _parentFrame: null,
      _url: 'https://www.saucedemo.com/cart.html',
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
      _guid: 'artifact@580afa51e9c1904b105a2b44b03ea3f4',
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
        - button "Cart, 2 items" [ref=e13]:
          - generic [ref=e14]: "2"
      - generic [ref=e15]: Your Cart
    - main [ref=e17]:
      - generic [ref=e18]:
        - generic [ref=e19]:
          - generic [ref=e20]: QTY
          - generic [ref=e21]: Description
          - generic [ref=e22]:
            - generic [ref=e23]: "1"
            - generic [ref=e24]:
              - button "View details for Sauce Labs Backpack" [ref=e25] [cursor=pointer]:
                - generic [ref=e26]: Sauce Labs Backpack
              - generic [ref=e27]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
              - generic [ref=e28]:
                - generic [ref=e29]: $29.99
                - button "Remove" [ref=e30] [cursor=pointer]
          - generic [ref=e31]:
            - generic [ref=e32]: "1"
            - generic [ref=e33]:
              - button "View details for Sauce Labs Bike Light" [ref=e34] [cursor=pointer]:
                - generic [ref=e35]: Sauce Labs Bike Light
              - generic [ref=e36]: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.
              - generic [ref=e37]:
                - generic [ref=e38]: $9.99
                - button "Remove" [ref=e39] [cursor=pointer]
        - generic [ref=e40]:
          - button "Continue Shopping" [ref=e41] [cursor=pointer]
          - button "Checkout" [ref=e42] [cursor=pointer]
  - contentinfo [ref=e43]:
    - list [ref=e44]:
      - listitem [ref=e45]:
        - link "X" [ref=e46] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e47]:
        - link "Facebook" [ref=e48] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e49]:
        - link "LinkedIn" [ref=e50] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e51]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import { test, expect } from "../Fixture/loginFixture.js";
  2  | import { Inventory } from "../Pages/SauceDemopages/InventoryPage.js";
  3  | import { Cart } from "../Pages/SauceDemopages/CartPage.js";
  4  | import { MESSAGES } from "../utils/constant.js";
  5  | 
  6  | 
  7  | 
  8  | test("TC_CART_01 — Cart badge reflects number of added items @smoke", async ({ loginpage }) => {
  9  | 
  10 |     const inventory = new Inventory(loginpage);
  11 |     await inventory.addmultipleproducttocart(["Sauce Labs Backpack", "Sauce Labs Bike Light"]);
  12 |     await inventory.cartProductCount('2');
  13 |     await inventory.waitforpage();
  14 | })
  15 | 
  16 | test("TC_CART_02 — Added items appear in the cart", async ({ loginpage }) => {
  17 |     const inventory = new Inventory(loginpage);
  18 |     const cart = new Cart(loginpage);
  19 |     await inventory.addmultipleproducttocart(["Sauce Labs Backpack", "Sauce Labs Bike Light"]);
  20 |     await inventory.cartpageLink();
  21 |     await cart.verifycartlist(["Sauce Labs Backpack", "Sauce Labs Bike Light"], [1, 1]);
  22 | 
  23 | 
  24 | 
  25 | })
  26 | 
  27 | test.only("TC_CART_03 — Cart page title is correct", async ({ loginpage }) => {
  28 | 
  29 |     const inventory = new Inventory(loginpage);
  30 |     const cart = new Cart(loginpage);
  31 |     await inventory.addmultipleproducttocart(["Sauce Labs Backpack", "Sauce Labs Bike Light"]);
  32 |     await inventory.cartpageLink();
> 33 |     await expect(loginpage).toHaveText(MESSAGES.YOUR_CART);
     |                             ^ Error: toHaveText can be only used with Locator object, was called with _Page <ref *1> _Page {
  34 |     console.log("Title validate successfully");
  35 | 
  36 | })
  37 | 
  38 | 
```