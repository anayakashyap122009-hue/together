
document.addEventListener("DOMContentLoaded", () => {

  // ALL 50 ORIGINAL PHOTO FILENAMES — UNCHANGED
  const photos = [
    "IMG_20260113_155227_290.jpg",
    "IMG_20260113_160405_109.jpg",
    "IMG_20260113_160406_774.jpg",
    "IMG_20260113_160409_197.jpg",
    "IMG_20260113_160415_085.jpg",
    "IMG_20260113_160420_831.jpg",
    "IMG_20260113_160424_112.jpg",
    "IMG_20260113_160425_561.jpg",
    "IMG_20260113_160427_144.jpg",
    "IMG_20260113_161211_602.jpg",
    "IMG_20260113_161252_513.jpg",
    "IMG_20260113_161254_688.jpg",
    "IMG_20260113_161310_286.jpg",
    "IMG_20260113_161311_985.jpg",
    "IMG_20260113_161313_675.jpg",
    "IMG_20260113_161315_282.jpg",
    "IMG_20260113_161318_513.jpg",
    "IMG_20260113_161337_301.jpg",
    "IMG_20260113_161510_879.jpg",
    "IMG_20260131_012755_175.jpg",
    "IMG_20260131_012801_398.jpg",
    "IMG_20260301_145820_733.jpg",
    "IMG_20260301_155519_019.jpg",
    "IMG_20260309_011237_972.jpg",
    "IMG_20260309_011258_793.jpg",
    "IMG_20260309_011300_907.jpg",
    "IMG_20260309_011302_507.jpg",
    "IMG_20260329_183021_125.jpg",
    "IMG_20260329_183033_509.jpg",
    "IMG_20260329_183036_380.jpg",
    "IMG_20260609_125708_090.jpg",
    "IMG_20260609_125717_151.jpg",
    "IMG_20260609_125720_557.jpg",
    "Snapchat-1136919921.jpg",
    "Snapchat-1425397626.jpg",
    "Snapchat-1599750746.jpg",
    "Snapchat-1797163783.jpg",
    "Snapchat-204805000.jpg",
    "Snapchat-228094425.jpg",
    "Snapchat-248980230.jpg",
    "Snapchat-262198797.jpg",
    "Snapchat-412408854.jpg",
    "Snapchat-422812956.jpg",
    "Snapchat-46564861.jpg",
    "Snapchat-473366138.jpg",
    "Snapchat-500372377.jpg",
    "Snapchat-544924990.jpg",
    "Snapchat-764333692.jpg",
    "Snapchat-829465564.jpg",
    "Snapchat-866842522.jpg"
  ];

  // 20 LONG ENGLISH LOVE LETTERS FROM RISHUU 💗
  const letters = [
    {
      title: "To My Cutest Babbyjaann",
      text: `Helloooo my sweetest babbyyyy, my precious little girl, my favourite person. 💗

Sometimes I genuinely don't know where to begin when it comes to writing about you, because there are so many feelings inside my heart that a few paragraphs could never completely explain. You have become such a beautiful part of my everyday thoughts. Your smile, your random conversations, your adorable little habits and even the smallest things about you have a special place in my heart.

I made this little website because I wanted to create something that belongs to our memories. Something you can open whenever you miss me, whenever you want a smile, or simply whenever you feel like remembering how special you are to me. Every picture, every letter and every little detail has been added with so much love.

My babby, I hope you never forget how precious you are. I don't need a special occasion to appreciate you. I want to remind you on ordinary days too. I loveeeee youuu sooooo muchhh, my beautiful Lakshitaaa. 💗`
    },
    {
      title: "My Little Penguin",
      text: `Helloooo my adorable penguinnnn, my little cutieee. 💗

There are so many tiny things about you that make me smile. Sometimes it's the way you talk, sometimes it's your random jokes, sometimes it's your expressions, and sometimes it's simply the thought of you that suddenly makes an ordinary moment feel special.

I hope you always feel comfortable being your real self around me. You never have to pretend to be happy when you're not, act perfect when you're tired, or hide your feelings just to make everything seem okay. You can be silly, sleepy, excited, quiet, dramatic or completely random. All those little versions of you deserve kindness and understanding.

I want to keep discovering new things about you, listening to your stories and learning what makes your eyes light up. Never stop being the unique and wonderful girl you are, my penguinnn. You are so precious, my babby. 💗`
    },
    {
      title: "Your Smile Is My Sunshine",
      text: `My beautiful sunshineee, my Lakshitaaa. 💗

If I could describe your smile, I would compare it to the warmest morning sunshine. It has this beautiful way of making everything feel a little lighter. Even the thought of you smiling can make me smile without realising it.

I wish you a life filled with countless reasons to laugh. I hope you get to experience beautiful places, discover your favourite things, listen to songs that make your heart happy and achieve everything you dream about. You deserve days that feel peaceful and moments that make you genuinely excited about life.

And sweetheart, please remember that you don't have to smile every single day. You are allowed to feel tired, confused or upset. You never have to hide your difficult moments. I hope I can always be someone who listens patiently and tries to understand you.

Keep smiling whenever your heart feels like it, my sunshine. The world deserves to see that beautiful smile of yours. 💗`
    },
    {
      title: "A Little Appreciation For You",
      text: `My beautiful malkinnnn, today this entire letter is dedicated to appreciating you. 💗

I wish you could sometimes see yourself through my eyes. You would notice so many beautiful little qualities that you might not even recognise in yourself. Your personality, your sense of humour, your expressions, your thoughts and the way you see the world make you someone truly special.

I don't admire you because I imagine you to be a perfect person. I appreciate you because you are a real person with your own opinions, emotions, dreams, strengths and imperfections. You don't have to change yourself to become somebody else's idea of perfect.

Thank you for every conversation, every laugh, every memory and every little moment we have shared. I hope you always receive the same kindness that you give to the people around you. And most importantly, I hope you learn to appreciate yourself as much as you deserve.

You are wonderful, my cutieee, and I hope you never forget that. 💗`
    },
    {
      title: "Whenever I Miss You",
      text: `My jaan, sometimes I miss you in the smallest and most unexpected moments. 💗

A random song starts playing and suddenly I think of you. I see something cute and immediately wish I could show it to you. Something funny happens and my first thought is that I want to tell you about it. It's funny how one person can become connected to so many ordinary little things.

I love our conversations, whether they last for hours or are just a few simple messages. I love those moments when we share random thoughts and forget about everything else for a while. Even the simplest conversations can become beautiful memories.

But my babby, I also want you to enjoy your own time, follow your interests and focus on everything that matters to you. You never need to feel pressured to reply instantly or always be available. I want our conversations to happen because we both genuinely enjoy them.

Until our next conversation, remember that someone is wishing you the happiest little moments. I miss you, my sweethearttt. 💗`
    },
    {
      title: "My Favourite Notification",
      text: `Helloooo my babbygirllll, my favourite notification. 💗

There is something so adorable about seeing your name appear on my screen. It doesn't matter whether it's a long message, a random picture, a silly joke or just a tiny update about your day. It makes me happy because it's a little piece of your world that you're sharing with me.

I love the conversations that begin without any particular topic. The random questions, the unexpected jokes, the teasing, the silly discussions and those moments when we somehow end up talking about the most unrelated things.

I hope we always feel comfortable sharing our thoughts with each other. I want us to be able to laugh together, talk honestly, listen patiently and never feel that we need to hide our real feelings.

And one more thing, my cutuuu babbyjaann: whenever you send me a message, please imagine a little smile travelling with it. Hehe. You make my ordinary days feel special. 💗`
    },
    {
      title: "For Your Difficult Days",
      text: `My sweetest sweethearttt, this letter is especially for the days when everything feels a little too much. 💗

I know that life isn't always easy. Sometimes things don't go as planned, sometimes your mind gets full of thoughts, and sometimes you may not even understand exactly why you feel a certain way. You don't need to have every answer immediately.

Please remember that you are allowed to take breaks. You are allowed to feel disappointed, to change your mind, to ask for some space and to take things at your own pace. Your feelings are important, even when you cannot find the perfect words to explain them.

I want to become better at listening to you, understanding your perspective and respecting what you need. I may not always know the perfect thing to say, but I can always try to be patient and thoughtful.

My jaan, you deserve peaceful days, genuine happiness and people who treat your feelings with care. Be gentle with yourself. You are doing better than you think. Sending you the warmest huggg. 💗`
    },
    {
      title: "Your Little Quirks",
      text: `My drama queeeennn, my adorable little cutieee. 💗

You know what? Sometimes the smallest things are the most memorable. Your random excitement, your funny expressions, your little habits, your unexpected reactions and all those tiny details make you wonderfully unique.

I love discovering these little things about you. They make me smile because they remind me that nobody else is exactly like you. You have your own way of expressing yourself, your own interests, your own thoughts and your own beautiful personality.

I never want you to feel that you have to hide the things that make you different. Keep enjoying what you love, keep exploring your interests and keep becoming the person you want to be.

I hope you always feel free to be yourself, without worrying about being judged. Stay adorable, stay curious and stay wonderfully you, my penguinnn. 💗`
    },
    {
      title: "A Thousand Tiny Thank-Yous",
      text: `Thank youuu, my beautiful betuuu, for all the little things. 💗

Thank you for the conversations, the laughter, the random updates, the memories and the moments that might look ordinary to everyone else but mean something special to me.

Thank you for sharing little pieces of your world with me. Thank you for letting me know about the things that make you happy, the things that annoy you, the songs you enjoy and the random thoughts that cross your mind.

I don't believe every beautiful moment needs to be a grand surprise. Sometimes happiness is found in a simple good morning message, a silly conversation, a shared joke or a peaceful moment when you feel understood.

I hope I also make you feel appreciated in those small everyday ways. I want to keep making genuine efforts, noticing the little things and showing you that your presence matters.

Sending you a million virtual hugs and endless affection, my jaan. Thank you for being you. 💗`
    },
    {
      title: "If I Could Send You A Hug",
      text: `My cutuuu babbyjaann, imagine the biggest, warmest and most comfortable huggg ever. 💗

A hug where you don't need to explain anything, prove anything or pretend to be okay. Just a little moment where you can relax, breathe and feel comfortable being yourself.

I wish you peaceful mornings, beautiful opportunities, exciting adventures and people who genuinely appreciate your presence. I hope you discover new things, achieve your dreams and create memories that you will remember with the biggest smile.

I want you to feel proud of your own journey. Celebrate the little victories, give yourself credit for your efforts and never underestimate how much you can achieve.

You have an entire world of possibilities waiting for you, my Lakshitaaa. Keep exploring it, keep growing and keep choosing the things that make your heart happy.

Until I can give you a real hug, please accept this little virtual one from your Rishuuu. 💗`
    },
    {
      title: "My Favourite Kind Of Magic",
      text: `My jaan, do you know what my favourite kind of magic is? 💗

It isn't always about grand surprises, beautiful destinations or extraordinary moments. Sometimes magic is simply having a conversation that makes you forget about the time. Sometimes it is hearing someone's name and smiling without even knowing why.

Sometimes it is finding a random little thing and immediately thinking of showing it to someone special. Sometimes it is remembering a funny moment and laughing all over again.

Those simple moments are beautiful because they happen naturally. They don't need to be perfect or carefully planned. They just need to be genuine.

I want to appreciate the little memories we create instead of rushing past them. I hope I can add laughter, warmth and kindness to your everyday life, just as you have added so many beautiful thoughts to mine.

Thank you for being part of my story, my sweethearttt. 💗`
    },
    {
      title: "You Deserve The Softest Love",
      text: `My beautiful Lakshitaaa, I want you to remember something very important. 💗

You deserve a love that makes you feel respected, appreciated and understood. A love that listens when you speak, celebrates your achievements, respects your boundaries and gives you space to become the person you dream of being.

You deserve kindness not only on special occasions but also during ordinary days. You deserve honest conversations, patience during misunderstandings and the freedom to express your feelings without being afraid of judgement.

I know I am not a perfect person. I will have things to learn, and sometimes I might make mistakes. But I want to take responsibility for them, communicate honestly and keep improving the way I express my care.

Your feelings matter to me, babby. I hope my words and actions always remind you that you deserve gentleness, respect and genuine happiness.

Never settle for believing that you are anything less than worthy of beautiful things. 💗`
    },
    {
      title: "A Note For Your Dreams",
      text: `My ambitious babbyyyy, this little letter is all about your dreams. 💗

I hope you achieve everything you work so hard for. I hope you discover new interests, learn exciting things, visit beautiful places and experience opportunities that make you proud of yourself.

Never make your dreams smaller just because something feels difficult today. You are allowed to aim high, change directions, make mistakes and begin again. Your journey belongs to you, and you deserve the freedom to build it in your own way.

I want to celebrate your achievements, even the tiny ones that other people might not notice. I want to see you excited about your future and confident about the possibilities ahead of you.

And please remember that your identity is so much bigger than any relationship. You have your own personality, ambitions, talents and beautiful individuality.

Keep growing, keep learning and keep shining, my cutieee. I will always be cheering for your happiness. 💗`
    },
    {
      title: "Our Silly Little Memories",
      text: `Helloooo my penguinnn, let's talk about our silly little memories. 💗

Sometimes the best memories are the ones that were never planned. Random conversations, unexpected jokes, little moments of teasing, adorable nicknames and those situations where we end up laughing about something completely ridiculous.

I love the idea of collecting more of these moments together. Not because every day needs to be extraordinary, but because ordinary moments can become meaningful when we genuinely enjoy them.

I hope we keep making memories that feel natural and honest. I hope we continue discovering new things about each other, sharing our favourite songs, talking about random topics and finding reasons to laugh.

Life doesn't always have to feel like a movie. Sometimes the simplest moments are the ones worth remembering the most.

Thank you for all the memories we have created so far, my beautiful betuuu. Here's to many more little moments filled with happiness. 💗`
    },
    {
      title: "When Words Fall Short",
      text: `My babbyjaann, sometimes even the longest paragraphs feel too small for everything I want to express. 💗

When I say I love you, there are so many feelings behind those three little words. There is affection, admiration, gratitude, excitement, respect and a genuine wish to see you happy.

I love learning about your thoughts. I love hearing about your day. I love discovering the little things that make you excited and understanding the things that matter to you.

I may not always express everything perfectly, and sometimes I might struggle to find the right words. But I hope that with time, my actions show the care that my words are trying to describe.

I want us to communicate openly, understand each other better and never take each other's feelings for granted.

So whenever you read this, remember that these words come from a heart that is genuinely grateful to have you in its life.

I loveeeee youuu, my sweetest jaan. More than this little letter could ever explain. 💗`
    },
    {
      title: "A Little Reminder: You're Enough",
      text: `My sweethearttt, I want to leave you with one of the most important reminders in this entire website: you are already enough. 💗

You don't need to become somebody else to deserve happiness. You don't need to impress everyone, meet impossible expectations or have everything figured out to be worthy of love and respect.

You are allowed to have strengths and weaknesses. You are allowed to make mistakes, learn new things, change your opinions and take your time. None of those things make you any less valuable.

Please remember to celebrate your achievements, even when they seem small. Give yourself credit for the difficult things you manage to do. Speak to yourself with kindness, especially on the days when you feel disappointed.

I hope you never forget that your individuality is something beautiful. Your dreams matter, your happiness matters and your peace matters.

Always be your own favourite person too, my Lakshitaaa. You deserve that kindness from yourself. 💗`
    },
    {
      title: "My Favourite Goodnight Wish",
      text: `Goodnighttt my cutest babbyyyy, my little sweethearttt. 💗

I hope your nights are peaceful, your dreams are beautiful and your mornings bring something lovely into your life. If today was tiring, I hope you get enough rest. If today was wonderful, I hope you carry that happiness into tomorrow.

You don't have to think about everything at once. Tomorrow is another opportunity to try new things, enjoy little moments and make memories. For now, just take a deep breath and allow yourself to relax.

Imagine a warm hug, a gentle forehead kiss and someone wishing you the sweetest dreams. That's exactly the little feeling I wanted to send through this letter.

Sleep peacefully, my jaan. May tomorrow be kinder, brighter and filled with little reasons to smile.

Sweet dreams, my betuuu, my penguinnn, my beautiful Lakshitaaa. I loveeeee youuu. 💗`
    },
    {
      title: "I Am Always Cheering For You",
      text: `My beautiful malkinnn, I hope you know that your little victories deserve to be celebrated too. 💗

Sometimes people only notice the big achievements, but I hope you also recognise the smaller steps you take every day. Completing something difficult, standing up for yourself, learning something new, facing a fear or simply getting through a challenging day — all of these things count.

You should be proud of the effort you put into your life, even when the results take time to appear. Your progress doesn't need to look like anybody else's.

I want you to keep believing in your abilities and exploring what makes you happy. You deserve to build a life that feels meaningful to you.

Keep going at your own pace, my babby. Take breaks when you need them, celebrate when you succeed and never stop believing in the possibilities ahead.

I am sending you the biggest cheer and the warmest smile. Proud of you, my cutieee. 💗`
    },
    {
      title: "A Promise To Keep Learning",
      text: `My jaan, there is a little promise I want to make to you. 💗

I won't promise that I will always know the perfect words or that I will never make a mistake. I am human too, and there will always be things I need to learn.

But I want to keep listening when you speak, understand your perspective instead of making assumptions, communicate honestly and apologise when I am wrong.

I want to respect your boundaries, appreciate your individuality and remember that your feelings deserve to be taken seriously. I want our conversations to feel comfortable, our laughter to feel natural and our memories to remain genuine.

I hope we continue learning about each other instead of expecting each other to be perfect. We both deserve patience, kindness and understanding.

Thank you for being yourself, my beautiful cutieee. I hope we keep growing as individuals and creating happy memories together. 💗`
    },
    {
      title: "The Last Letter, Not The Last Feeling",
      text: `My sweetest Lakshitaaa, this might be the last letter in this little collection, but it is definitely not the end of all the beautiful things I want to tell you. 💗

If you have reached this far, thank you for spending your time exploring this little website. I hope every page brought a smile to your face and every photograph reminded you of something lovely.

I made this because I wanted to give you something personal. Something filled with pictures, memories, little details and words that came from my heart. It may be a small website, but every part of it carries a little piece of my affection for you.

I admire your smile, your individuality, your dreams and all the little qualities that make you the person you are. I hope you continue laughing, exploring, learning and choosing the things that make you happy.

No pressure to be perfect, no expectations to have every answer. Just keep being your beautiful self.

Stay happy, my betuuu. Keep shining, my sweethearttt. Sending you infinite hugs and endless love.

I loveeeee youuu sooooo muchhh, my cutuuu babbyjaann. 💗

With all my love,
Your Rishuuu 💗`
    }
  ];

  // PUT PHOTOS IN THE MAIN SECTIONS
  function setPhoto(id, index) {
    const img = document.getElementById(id);
    if (img) {
      img.src = photos[index % photos.length];
    }
  }

  setPhoto("heroPhoto", 0);
  setPhoto("welcomePhoto", 5);
  setPhoto("promisePhoto", 18);
  setPhoto("finalPhoto", photos.length - 1);

  // LETTER NAVIGATION
  let currentLetter = 0;

  const letterNumber = document.getElementById("letterNumber");
  const letterTitle = document.getElementById("letterTitle");
  const letterText = document.getElementById("letterText");
  const letterCounter = document.getElementById("letterCounter");
  const letterPhoto = document.getElementById("letterPhoto");
  const letterPhotoCaption = document.getElementById("letterPhotoCaption");
  const prevButton = document.getElementById("prevLetter");
  const nextButton = document.getElementById("nextLetter");
  const dotsContainer = document.getElementById("letterDots");

  function showLetter(index) {
    currentLetter = Math.max(0, Math.min(index, letters.length - 1));

    const item = letters[currentLetter];
    const number = String(currentLetter + 1).padStart(2, "0");
    const total = String(letters.length).padStart(2, "0");

    if (letterNumber) letterNumber.textContent = `LETTER ${number} / ${total}`;
    if (letterCounter) letterCounter.textContent = `${number} / ${total}`;
    if (letterTitle) letterTitle.textContent = item.title;
    if (letterText) letterText.textContent = item.text;

    if (letterPhoto) {
      letterPhoto.src = photos[(currentLetter + 1) % photos.length];
    }

    if (letterPhotoCaption) {
      letterPhotoCaption.textContent = `A little memory for letter ${number} 💗`;
    }

    if (prevButton) {
      prevButton.disabled = currentLetter === 0;
      prevButton.style.opacity = prevButton.disabled ? ".35" : "1";
    }

    if (nextButton) {
      nextButton.disabled = currentLetter === letters.length - 1;
      nextButton.style.opacity = nextButton.disabled ? ".35" : "1";
    }

    document.querySelectorAll(".letter-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === currentLetter);
    });
  }

  if (dotsContainer) {
    letters.forEach((letter, index) => {
      const dot = document.createElement("button");
      dot.className = "letter-dot";
      dot.type = "button";
      dot.setAttribute("aria-label", `Open letter ${index + 1}`);
      dot.addEventListener("click", () => showLetter(index));
      dotsContainer.appendChild(dot);
    });
  }

  if (prevButton) {
    prevButton.addEventListener("click", () => showLetter(currentLetter - 1));
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => showLetter(currentLetter + 1));
  }

  showLetter(0);

  // GALLERY — ALL 50 PHOTOS
  const photoGrid = document.getElementById("photoGrid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  let currentPhoto = 0;

  if (photoGrid) {
    photos.forEach((filename, index) => {
      const item = document.createElement("button");
      item.className = "photo-item";
      item.type = "button";
      item.setAttribute("aria-label", `Open Lakshita photo ${index + 1}`);

      const img = document.createElement("img");
      img.src = filename;
      img.alt = `Lakshita photo ${index + 1}`;
      img.loading = "lazy";

      const number = document.createElement("span");
      number.className = "photo-number";
      number.textContent = `♡ ${String(index + 1).padStart(2, "0")}`;

      item.append(img, number);
      item.addEventListener("click", () => openLightbox(index));
      photoGrid.appendChild(item);
    });
  }

  function openLightbox(index) {
    if (!lightbox) return;

    currentPhoto = index;
    updateLightbox();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;

    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function updateLightbox() {
    if (lightboxImage) {
      lightboxImage.src = photos[currentPhoto];
    }

    if (lightboxCaption) {
      lightboxCaption.textContent =
        `A little moment · ${currentPhoto + 1} / ${photos.length}`;
    }
  }

  function previousPhoto() {
    currentPhoto = (currentPhoto - 1 + photos.length) % photos.length;
    updateLightbox();
  }

  function nextPhoto() {
    currentPhoto = (currentPhoto + 1) % photos.length;
    updateLightbox();
  }

  const closeLightboxButton = document.getElementById("closeLightbox");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  if (closeLightboxButton) {
    closeLightboxButton.addEventListener("click", closeLightbox);
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", previousPhoto);
  }

  if (lightboxNext) {
    lightboxNext.addEventListener("click", nextPhoto);
  }

  if (lightbox) {
    lightbox.addEventListener("click", event => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", event => {
    if (!lightbox || !lightbox.classList.contains("open")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") previousPhoto();
    if (event.key === "ArrowRight") nextPhoto();
  });

  // BACKGROUND MUSIC — ONE SONG THROUGHOUT THE WEBSITE
  const music = document.getElementById("bgMusic");
  const musicButton = document.getElementById("musicButton");

  if (music) {
    music.src = "song.mp3";
    music.loop = true;
    music.preload = "auto";
    music.load();
  }

  if (music && musicButton) {
    musicButton.textContent = "♫ Play our song";

    musicButton.addEventListener("click", async () => {
      if (music.paused) {
        try {
          await music.play();
          musicButton.textContent = "♫ Pause our song";
        } catch (error) {
          console.error("Music playback failed:", error);
          musicButton.textContent = "Music unavailable — check song.mp3";
        }
      } else {
        music.pause();
        musicButton.textContent = "♫ Play our song";
      }
    });

    music.addEventListener("ended", () => {
      musicButton.textContent = "♫ Play our song";
    });

    music.addEventListener("pause", () => {
      musicButton.textContent = "♫ Play our song";
    });

    music.addEventListener("play", () => {
      musicButton.textContent = "♫ Pause our song";
    });

    music.addEventListener("error", () => {
      console.error("Could not load song.mp3. Check its filename and location.");
      musicButton.textContent = "Music unavailable — check file";
    });
  }

  // FLOATING STARS
  const stars = document.getElementById("stars");

  if (stars) {
    for (let i = 0; i < 65; i++) {
      const star = document.createElement("span");
      star.className = "star";
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.animationDelay = `${Math.random() * 4}s`;
      stars.appendChild(star);
    }
  }

  // FLOATING HEARTS
  const heartLayer = document.getElementById("floatingHearts");

  function addHeart() {
    if (!heartLayer) return;

    const heart = document.createElement("span");
    heart.className = "heart-float";
    heart.textContent = ["♡", "💗", "♥"][Math.floor(Math.random() * 3)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${12 + Math.random() * 17}px`;
    heart.style.animationDuration = `${9 + Math.random() * 8}s`;

    heartLayer.appendChild(heart);

    setTimeout(() => heart.remove(), 18000);
  }

  if (heartLayer) {
    for (let i = 0; i < 8; i++) {
      setTimeout(addHeart, i * 700);
    }

    setInterval(addHeart, 1800);
  }

});
