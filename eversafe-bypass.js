Java.perform(function () {
    console.log("Bypassing Eversafe RASP by YML https://medium.com/@yoshilutfi")
    console.log("[*] Frida Eversafe Bypass Initialized");

    try {
        // Cek apakah class Eversafe tersedia
        var Eversafe = Java.use("kr.co.everspin.eversafe.h");

        // Hook method statis 'i()' dan kembalikan dummy instance
        Eversafe.i.implementation = function () {
            console.log("[+] Hooked h.i() - returning dummy object");

            // Buat dummy instance dari class h
            var dummy = Java.use("kr.co.everspin.eversafe.h").$new();

            return dummy;
        };

        // Optional: bisa juga override 'n' agar tidak crash (defensive)
        Eversafe.n.overload('java.lang.String', 'java.lang.String', 'java.util.Map').implementation = function (a, b, c) {
            console.log("[+] Bypassed h.n():", a, b);
            return this;
        };

        console.log("[+] Eversafe hooks registered successfully");
    } catch (e) {
        console.log("[-] Eversafe hook failed: " + e);
    }

    try {
        // Coba hook FakeFinder kalau tersedia
        var FakeFinder = Java.use("com.secuchart.android.sdk.FakeFinder");
        FakeFinder.a.overload('android.content.Context').implementation = function (ctx) {
            console.log("[+] FakeFinder.a(Context) called - bypassed");
            return false;
        };
    } catch (e) {
        console.log("[-] FakeFinder hook failed (not found): " + e);
    }

    console.log("[*] All hooks attempted.");
});
