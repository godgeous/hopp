<p align="center"><img src="docs/share.png" alt="Hopp. Files and chat between your own devices, on Windows and Android" width="100%"></p>

<p align="center">
<b>A small round button that sends files and messages between your own devices.</b><br>
Windows and Android. Free, and no account needed.
</p>

<h2 align="center"><a href="https://godgeous.github.io/hopp/">Play with Hopp in your browser</a></h2>

<h3 align="center">
<a href="https://github.com/godgeous/hopp/releases/latest/download/Hopp.exe">Get Hopp for Windows</a>
&nbsp;·&nbsp;
<a href="https://github.com/godgeous/hopp/releases/latest/download/Hopp.apk">Get Hopp for Android</a>
</h3>

<p align="center">
<b><!--exe-->359 KB<!----> on Windows. <!--apk-->109 KB<!----> on Android.</b> Both together are smaller than one photo.<br>
<b>Away from home?</b> Hopp is made to reach your own devices through <a href="#away-from-home">Tailscale</a>.
</p>

<p align="center"><img src="pictures/csharp.svg" alt="The Windows app is written in C#" height="40">&nbsp;&nbsp;<img src="pictures/java.svg" alt="The Android app is written in Java" height="40"></p>

## Drag. Drop. Done.

Drag a file onto the button and let go. Hopp holds it, and one click on a device sends it. If only one device is connected, the file goes there straight away. Or click the button, then **Send a file**. If sending stops halfway, send it again and Hopp carries on where it stopped.

<img src="pictures/drag.gif" alt="A photo is dropped on the Hopp button, and a click on Grandma's tablet sends it" width="100%">

**[Watch the Hopp video](https://godgeous.github.io/hopp/#video)** (2 minutes, with sound)

## Say something

Hopp has a chat too. One tick means your message is on its way, two ticks mean it arrived, and two blue ticks mean it was read. You can also send files or a message to many devices at once. There are 13 themes to choose from.

<img src="pictures/chat.png" alt="The Hopp chat window" width="100%">

## Pick a face

Eight buttons, and each one moves in its own way. If you want it out of the way, let it slide off the edge of the screen.

<img src="pictures/icons.png" alt="Buddy, Together, Pinwheel, Open door, Parcel, Pulse, Lighthouse and Spring" width="100%">

## Start in three steps

1. Put Hopp on both devices and open it. Both must use the same Wi-Fi. [No Wi-Fi around?](#no-wi-fi-around)
2. Choose the other device. It shows six numbers.
3. Type the six numbers. You only do this once for each device.

Hopp has a short guide in large text for anyone who isn't used to apps.

### On Windows

Works on Windows 10 and 11, on Intel, AMD and ARM. Open `Hopp.exe` and choose **Install**. You don't need a password.

Windows may say that it protected your PC, because Hopp is new and doesn't have a paid certificate. If you got the file from this page, choose **More info**, then **Run anyway**. Windows may also ask about network access. Hopp needs it to find your other devices.

### On Android

Works on Android 10 and newer. Open `Hopp.apk`. Android asks you to allow installing from your browser, because Hopp isn't in the Play Store.

## No Wi-Fi around?

One device makes a small network of its own, and the other joins it with a password or a QR code. Then Hopp works as always. Choose **Connect without Wi-Fi** where you add a device. The small network has no internet, and it ends when you press **Stop** or close Hopp. On Android 10 to 12, Android asks for your location first, because it counts finding devices nearby as location. Hopp doesn't use where you are.

This is new in 1.6 and may not work on every device, so please [say how it goes](https://github.com/godgeous/hopp/issues).

## Away from home

<img src="pictures/tailscale.png" alt="A home and a café joined by a bridge" width="100%">

Hopp is made to work with [Tailscale](https://tailscale.com), a separate app that joins your devices when they aren't on the same Wi-Fi. Put Tailscale on both devices, then add the other device in Hopp by its Tailscale address. This part is new and hasn't had much testing, so please [say how it goes](https://github.com/godgeous/hopp/issues).

## Good to know

- Files and messages go straight from one of your devices to the other. Hopp keeps no copy online.
- They are locked on the way with a key that only your two devices have.
- **History** lists every file you sent and received. You can search it, clear it and save it as a file. It stays on your device.
- Hopp looks on this page for a new version once a day. You can turn that off in Settings. Nothing is installed until you say so, and your chats stay.

## Happy with Hopp?

Give it a star at the top of this page. If something doesn't work, [tell me about it](https://github.com/godgeous/hopp/issues).
