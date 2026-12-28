plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}
android {
    namespace = "pl.ultimateuniverse.guidebook"
    compileSdk = 36
    defaultConfig {
        applicationId = "pl.ultimateuniverse.guidebook"
        minSdk = 26
        targetSdk = 36
        versionCode = 21
        versionName = "0.1.20"
    }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
}
kotlin { compilerOptions { jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17) } }
dependencies {
    implementation("androidx.activity:activity:1.11.0")
    implementation("androidx.webkit:webkit:1.14.0")
}
