<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="DEEJAY DARVO - Beats, Mixes, Events">
  <title>DEEJAY DARVO</title>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
</head>
<body class="bg-gray-900 text-white font-sans">

  <!-- Header -->
  <header class="max-w-5xl mx-auto p-6 flex items-center justify-between">
    <div class="flex items-center space-x-4">
      <div class="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-yellow-400 flex items-center justify-center text-black font-bold text-lg">DD</div>
      <div>
        <h1 class="text-2xl font-extrabold">DEEJAY DARVO</h1>
        <p class="text-sm text-gray-300">Beats • Mixes • Events</p>
      </div>
    </div>
    <nav class="space-x-4 hidden md:block">
      <a href="#home" class="text-gray-200 hover:text-white">Home</a>
      <a href="#mixes" class="text-gray-200 hover:text-white">Mixes</a>
      <a href="#events" class="text-gray-200 hover:text-white">Events</a>
      <a href="#gallery" class="text-gray-200 hover:text-white">Gallery</a>
      <a href="#contact" class="text-gray-200 hover:text-white">Contact</a>
    </nav>
  </header>

  <!-- Hero Section -->
  <section id="home" class="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 items-center bg-gradient-to-r from-black via-gray-800 to-black rounded-2xl p-8 shadow-lg">
    <div>
      <h2 class="text-4xl font-bold">Keep the party alive — anywhere, anytime.</h2>
      <p class="mt-4 text-gray-300">Latest mixes, live sets, and booking info for DEEJAY DARVO. Plug in and vibe.</p>
      <div class="mt-6 flex space-x-4">
        <a href="#mixes" class="px-4 py-2 rounded-2xl bg-white text-black font-semibold shadow">Listen Now</a>
        <a href="#contact" class="px-4 py-2 rounded-2xl border border-gray-600">Book Me</a>
      </div>
    </div>
    <div class="bg-gray-900 rounded-xl p-4">
      <h3 class="text-lg font-semibold mb-3">Latest Mix</h3>
      <iframe title="latest-mix" width="100%" height="80" scrolling="no" frameborder="no" allow="autoplay" src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/308"></iframe>
    </div>
  </section>

  <!-- Mixes Section -->
  <section id="mixes" class="max-w-5xl mx-auto bg-gray-850 rounded-2xl p-6 mt-8">
    <h3 class="text-2xl font-bold mb-4">Mixes</h3>
    <div class="grid md:grid-cols-2 gap-4">
      <div class="bg-gray-800 p-4 rounded-lg shadow">
        <div class="font-semibold">Sunset Grooves - Live Mix</div>
        <div class="text-sm text-gray-400">60 min house + afrobeat journey.</div>
        <iframe width="100%" height="120" scrolling="no" frameborder="no" allow="autoplay" src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/308"></iframe>
      </div>
      <div class="bg-gray-800 p-4 rounded-lg shadow">
        <div class="font-semibold">Late Night Sessions #2</div>
        <div class="text-sm text-gray-400">Deep cuts and chill vibes.</div>
        <p class="mt-2 text-gray-400 text-sm">Coming soon...</p>
      </div>
    </div>
  </section>

  <!-- Events Section -->
  <section id="events" class="max-w-5xl mx-auto bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-6 mt-8">
    <h3 class="text-2xl font-bold mb-4">Upcoming Events</h3>
    <div class="grid md:grid-cols-2 gap-4">
      <div class="p-4 bg-gray-800 rounded-lg">
        <div class="font-semibold">Club Eclipse - Nairobi</div>
        <div class="text-sm text-gray-400">Aug 28, 2025</div>
      </div>
      <div class="p-4 bg-gray-800 rounded-lg">
        <div class="font-semibold">Rooftop Vibes - Mombasa</div>
        <div class="text-sm text-gray-400">Sep 12, 2025</div>
      </div>
    </div>
  </section>

  <!-- Gallery Section -->
  <section id="gallery" class="max-w-5xl mx-auto bg-gray-850 rounded-2xl p-6 mt-8">
    <h3 class="text-2xl font-bold mb-4">Gallery</h3>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
      <div class="h-36 bg-gray-800 rounded flex items-center justify-center text-gray-500 text-xs">Image 1</div>
      <div class="h-36 bg-gray-800 rounded flex items-center justify-center text-gray-500 text-xs">Image 2</div>
      <div class="h-36 bg-gray-800 rounded flex items-center justify-center text-gray-500 text-xs">Image 3</div>
      <div class="h-36 bg-gray-800 rounded flex items-center justify-center text-gray-500 text-xs">Image 4</div>
    </div>
  </section>

  <!-- Contact Section -->
  <section id="contact" class="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 bg-gradient-to-r from-black via-gray-900 to-black rounded-2xl p-6 mt-8">
    <div>
      <h3 class="text-2xl font-bold">About DEEJAY DARVO</h3>
      <p class="mt-3 text-gray-300">I spin a mix of afro-house, tech-house and the best party bangers. Available for clubs, private events and radio sets. Based in Kenya.</p>
    </div>
    <div>
      <h3 class="text-lg font-semibold">Booking & Contact</h3>
      <form class="mt-3 space-y-3" action="mailto:bookings@deejaydarvo.com" method="POST" enctype="text/plain">
        <input required name="name" placeholder="Your name" class="w-full rounded p-2 bg-gray-800 text-white text-sm" />
        <input required name="email" type="email" placeholder="Email" class="w-full rounded p-2 bg-gray-800 text-white text-sm" />
        <textarea name="details" placeholder="Event details" class="w-full rounded p-2 bg-gray-800 text-white text-sm h-28"></textarea>
        <button type="submit" class="px-4 py-2 rounded bg-pink-600 font-semibold">Send Booking</button>
      </form>
    </div>
  </section>

  <!-- Footer -->
  <footer class="text-center text-gray-500 py-6">© 2025 DEEJAY DARVO • Made with ❤️</footer>

</body>
</html>
