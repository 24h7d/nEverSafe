if (ObjC.available) {
    try {
        var appDelegate = ObjC.classes["Runner.AppDelegate"];

        var method = appDelegate["- eversafeDidFindThreats:"];

        Interceptor.attach(method.implementation, {
            onEnter: function (args) {
                console.log("")
                console.log("-- Bismillah, trying to bypass RASP module in iOS application --")
                console.log("")
                console.log("----------------------------------------------------------------")
                console.log("[*] Eversafe threat detected, original arg:", new ObjC.Object(args[2]));
                console.log("----------------------------------------------------------------")

                // Ganti dengan array kosong
                var NSArray = ObjC.classes.NSMutableArray;
                var empty = NSArray.alloc().init();
                args[2] = empty;
                // console.log("[*] Replaced with empty NSArray");
                console.log("[*] Bypassing detected threat")
            },
            onLeave: function (retval) {
                console.log("[*] Bypassed RASP module");
            }
        });

        var failMethod = appDelegate["- eversafeDidFailWithErrorCode:errorMessage:"];

        Interceptor.attach(failMethod.implementation, {
            onEnter: function (args) {
                console.log("[!] Eversafe failed with code:", new ObjC.Object(args[2]), "message:", new ObjC.Object(args[3]));
                
                // Cegah panic
                var NSString = ObjC.classes.NSString;
                args[2] = NSString.stringWithString_("0");
                args[3] = NSString.stringWithString_("OK");
            },
            onLeave: function (retval) {
                console.log("[*] Bypassed eversafeDidFailWithErrorCode");
            }
        });

        Interceptor.attach(Module.findExportByName(null, "exit"), {
            onEnter: function (args) {
                console.log("[!] Intercepted exit() call. Preventing app termination.");
                args[0] = ptr(0);
            },
            onLeave: function (retval) {
                retval.replace(0);
            }
        });

        Interceptor.attach(Module.findExportByName(null, "abort"), {
            onEnter: function () {
                console.log("[!] Intercepted abort() call. Preventing crash.");
            },
            onLeave: function (retval) {
                retval.replace(0);
            }
        });

    } catch (err) {
        console.log("[-] Error:", err.message);
    }
}

