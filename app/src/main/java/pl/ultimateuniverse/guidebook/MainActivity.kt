package pl.ultimateuniverse.guidebook

import android.annotation.SuppressLint
import android.content.Intent
import android.content.ActivityNotFoundException
import android.net.Uri
import android.os.Bundle
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.webkit.WebViewAssetLoader
import java.io.ByteArrayInputStream

/** Local, offline host. No internet permission; only bundled content is rendered. */
class MainActivity : ComponentActivity() {
    private lateinit var page: WebView
    private var fileCallback: ValueCallback<Array<Uri>>? = null
    private val audioPicker = registerForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        fileCallback?.onReceiveValue(uri?.let { arrayOf(it) })
        fileCallback = null
    }
    private inner class ExitBridge {
        @JavascriptInterface fun closeApp() { runOnUiThread { finishAndRemoveTask() } }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val loader = WebViewAssetLoader.Builder().addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this)).build()
        page = WebView(this).apply {
            setBackgroundColor(0xFF050509.toInt())
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = false
            settings.allowContentAccess = true
            settings.mediaPlaybackRequiresUserGesture = false
            isHorizontalScrollBarEnabled = false
            addJavascriptInterface(ExitBridge(), "UniverseHost")
            webViewClient = object : WebViewClient() {
                override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                    val uri = request.url
                    if (uri.scheme == "https" && uri.host == "appassets.androidplatform.net") return false
                    val host = uri.host.orEmpty().lowercase()
                    val referenceHost = host.endsWith(".wikipedia.org") || host == "wikipedia.org" ||
                        host.endsWith(".nasa.gov") || host.endsWith(".esa.int") || host == "home.cern" || host == "arxiv.org" ||
                        host == "newscenter.lbl.gov" || host == "www-sk.icrr.u-tokyo.ac.jp" || host == "cerncourier.com" || host == "humanorigins.si.edu" || host == "play.inaf.it" || host == "www.nhm.ac.uk" ||
                        host == "www.einstein-online.info" || host == "online.kitp.ucsb.edu" || host == "esahubble.org" ||
                        host == "chandra.cfa.harvard.edu" || host == "authors.library.caltech.edu" || host == "www.caltech.edu" || host == "www.ox.ac.uk" || host == "pubs.usgs.gov" || host == "news.uchicago.edu" || host == "openstax.org" ||
                        host == "www.astronomy.ohio-state.edu" || host == "ligo.org" || host == "www.mpia.de" || host == "www.hq.eso.org" || host == "www.eso.org" || host == "hackanexoplanet.esa.int" || host == "commons.wikimedia.org" || host == "creativecommons.org"
                    if (request.isForMainFrame && uri.scheme == "https" && referenceHost) {
                        try { startActivity(Intent(Intent.ACTION_VIEW, uri).addCategory(Intent.CATEGORY_BROWSABLE)) }
                        catch (_: ActivityNotFoundException) {
                            Toast.makeText(this@MainActivity, "Brak przeglądarki do otwarcia odnośnika.", Toast.LENGTH_SHORT).show()
                        }
                    }
                    return true
                }
                override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? {
                    if (request.url.scheme == "https" && request.url.host == "appassets.androidplatform.net") {
                        return loader.shouldInterceptRequest(request.url)?.apply {
                            if (request.url.path?.endsWith(".mjs") == true) mimeType = "text/javascript"
                        }
                    }
                    return WebResourceResponse("text/plain", "UTF-8", 403, "Forbidden", emptyMap(), ByteArrayInputStream(ByteArray(0)))
                }
            }
            webChromeClient = object : WebChromeClient() {
                override fun onShowFileChooser(view: WebView, callback: ValueCallback<Array<Uri>>, parameters: FileChooserParams): Boolean {
                    fileCallback?.onReceiveValue(null); fileCallback = callback
                    return try { audioPicker.launch(arrayOf("audio/*")); true } catch (_: Exception) { fileCallback = null; false }
                }
            }
        }
        val container = FrameLayout(this).apply {
            setBackgroundColor(0xFF050509.toInt())
            addView(page, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT))
        }
        ViewCompat.setOnApplyWindowInsetsListener(container) { view, insets ->
            val bars = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
            view.setPadding(bars.left, bars.top, bars.right, bars.bottom); insets
        }
        setContentView(container)
        WindowCompat.getInsetsController(window, container).apply {
            isAppearanceLightStatusBars = false; isAppearanceLightNavigationBars = false
        }
        ViewCompat.requestApplyInsets(container)
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                page.evaluateJavascript("window.universeGuide?.back() ?? false") { if (it != "true") finish() }
            }
        })
        page.loadUrl("https://appassets.androidplatform.net/assets/index.html")
    }
    override fun onPause() {
        if (::page.isInitialized) { page.evaluateJavascript("window.universeGuide?.pause()", null); page.onPause() }
        super.onPause()
    }
    override fun onResume() {
        super.onResume()
        if (::page.isInitialized) { page.onResume(); page.evaluateJavascript("window.universeGuide?.resume()", null) }
    }
    override fun onDestroy() {
        fileCallback?.onReceiveValue(null); fileCallback = null
        if (::page.isInitialized) { page.removeJavascriptInterface("UniverseHost"); page.destroy() }
        super.onDestroy()
    }
}
