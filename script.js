
document.addEventListener("DOMContentLoaded", () => {

  // YOUR ORIGINAL UPLOADED PHOTO FILENAMES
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

  // 20 PERSONAL LETTERS FROM RISHUUU 💗
  const letters = [
    {
      title: "To my cutuuu babbyjaann",
      text: `Helloooo meri sabse pyaariii babbyyyy 💗

Kabhi kabhi mujhe sach mein samajh nahi aata ki shuru kahaan se karoon, kyunki tumhare liye mere dil mein itni saari baatein hain. Meri betuuu, tumhari smile, tumhari random baatein, tumhara cute sa nakhra aur tumhara woh apna sa andaaz mere din ko kitna pyaara bana deta hai, shayad main words mein kabhi poora explain hi nahi kar paaunga.

Maine yeh website isliye banayi kyunki main chahta tha tumhare paas ek aisi jagah ho jahan tum jab chaaho aa sako aur meri taraf se thoda sa pyaar feel kar sako. I loveeeee youuu meri jaan, more than these little paragraphs can ever say. 💗`
    },
    {
      title: "Meri pyaari si penguinnn",
      text: `Oiii meri penguinnnn, meri chhoti si cutieee 💗

Tumhe pata hai, mujhe tumhari chhoti chhoti baatein kitni pyaari lagti hain? Kabhi tumhara random sa message, kabhi tumhara hasi mazaak, kabhi tumhara mood aur kabhi bina kisi reason ke tumhara yaad aa jaana. These tiny things make ordinary days feel a little more special.

Main chahta hoon tum hamesha apni asli wali self raho. Goofy hona hai toh goofy raho, sleepy hona hai toh sleepy, chup rehna hai toh woh bhi bilkul okay. Tumhe mere saamne perfect banne ki zaroorat nahi hai, meri jaan. Tum jaisi ho, waise hi pyaari ho. 💗`
    },
    {
      title: "Your smile, my sunshine",
      text: `Meri sunshineee, meri Lakshitaaa 💗

Agar main tumhari smile ko kisi cheez se compare karoon toh shayad woh ek peaceful si subah hogi, jahan sab kuch halka, warm aur beautiful lagta hai. I hope tumhare paas hamesha smile karne ke reasons ho, tumhare favourite songs ho, yummy food ho, cute surprises ho aur aise log ho jo tumhe dil se samjhein.

Aur jab kabhi din thoda difficult ho, toh please yaad rakhna ki tumhe har waqt strong ya cheerful dikhne ki zaroorat nahi. Rest lena, rona, complain karna, ya bas quiet rehna — sab allowed hai. I am always wishing the softest and happiest things for you, meri betu. 💗`
    },
    {
      title: "A little appreciation for you",
      text: `Meri malkinnnn, aaj bas tumhari appreciation karni haiii 💗

Tum mein bahut si aisi baatein hain jo shayad tum khud notice bhi nahi karti. Tumhara apna perspective, tumhari baatein, tumhara sense of humour, tumhari little habits — all these things make you uniquely you. Main tumhe kisi imaginary perfect person ki tarah nahi dekhta. Mujhe tumhari real personality pyaari lagti hai.

Thank you for being a part of my life and for all the little moments we've shared. I hope tum khud ko bhi utni hi kindness do jitni kindness tum deserve karti ho. Lots and lots of pyaar, meri cutieee. 💗`
    },
    {
      title: "When I miss you",
      text: `Meri jaan, jab tum yaad aati ho na, toh kabhi kabhi ek simple sa message bhi poora din bana deta hai. 💗

Kabhi koi song sunke tum yaad aa jaati ho, kabhi koi random si cheez dekh ke lagta hai ki yeh tumhe dikhani chahiye, aur kabhi bas mann karta hai tumse thodi der baat kar loon. It is funny how little things start reminding you of someone special.

Main tumhe miss karta hoon, but I never want you to feel that you have to be available all the time. Apna time lo, apni duniya enjoy karo, apne dreams chase karo. Jab bhi hum baat karein, I want it to feel natural and happy. 💗`
    },
    {
      title: "My favourite notification",
      text: `Hellooo meri babbygurl 💗

Tumhara naam screen par dekhna honestly ek alag hi smile le aata hai. Chahe message chhota ho, random ho, ya sirf ek silly emoji — it still feels special because it came from you.

Mujhe humari random conversations pasand hain, woh baatein jinka koi topic nahi hota, woh silly jokes jo sirf humein funny lagte hain, aur woh moments jab time ka pata hi nahi chalta. I hope hum hamesha ek dusre se openly baat kar sakein, bina kisi hesitation ke.

Aur haan, meri cutuuu, tumhare messages ke saath tumhari smile bhi complimentary bhejna kabhi mat bhoolna. Hehe. 💗`
    },
    {
      title: "For your difficult days",
      text: `Meri sweethearttt, agar kabhi tumhara din achha na ho, toh yeh letter tumhare liye hai. 💗

Tumhe har cheez ka answer turant dhoondhne ki zaroorat nahi. Kabhi kabhi bas breathe karna, paani peena, thoda rest karna aur khud ko time dena enough hota hai. You are allowed to have bad days. You are allowed to change your mind. You are allowed to ask for space.

Main chahta hoon tumhe hamesha respect, patience aur understanding mile — mujhse bhi. Agar kabhi main kuch samajh na paaun, toh mujhe batana; main sunne aur seekhne ki koshish karunga. You matter, meri jaan. A lot. 💗`
    },
    {
      title: "Your little quirks",
      text: `Meri drama queen, meri pyaari si cutieee 😭💗

Tumhari little quirks hi toh tumhe tum banati hain. Tumhara random excitement, kabhi extra cute ho jaana, kabhi silly si baat par hasna, kabhi apne mood mein rehna — I find these things adorable.

Main nahi chahta ki tum apni personality ko kisi ke liye change karo. Tumhe jo pasand hai woh pasand rakho, jo dreams hain unke peeche jao, aur jo boundaries hain unhe confidently rakho. I want to keep discovering all the little things that make you happy.

Stay your own favourite person too, meri penguinnn. 💗`
    },
    {
      title: "A thousand tiny thank-yous",
      text: `Thank youuu meri betuuu, for the little things. 💗

Thank you for the conversations, the laughs, the memories, the random updates, and the moments that may look ordinary but mean something to me. Thank you for letting me know little pieces of your world.

Main har ek moment ko grand gesture nahi banana chahta. Kabhi ek simple good morning, kabhi ek silly joke, kabhi ek peaceful conversation — these are beautiful too. I hope I also make you feel appreciated in small, everyday ways.

You deserve care that is consistent, gentle and genuine. Sending you the biggest virtual huggg, meri jaan. 💗`
    },
    {
      title: "If I could send you a hug",
      text: `Meri cutuuu babbyjaann, imagine ek bohot tight sa virtual huggg 🤗💗

Aisa hug jisme tumhe kuch explain na karna pade, kuch prove na karna pade, bas ek moment ke liye relax kar sako. I hope life gives you peaceful mornings, safe people, good opportunities and countless reasons to feel proud of yourself.

Main chahta hoon tum apne goals ke liye excited raho, apne interests explore karo aur apni happiness ko priority do. Tumhari duniya bohot beautiful ho, meri Lakshitaaa. And whenever you need a little reminder to be gentle with yourself, come back to this note. 💗`
    },
    {
      title: "My favourite kind of magic",
      text: `Meri jaan, mere liye magic hamesha fireworks ya grand surprises nahi hota. Kabhi kabhi magic ek simple conversation hoti hai, kisi ka naam sunke smile aa jaana, ya kisi random moment ka memory ban jaana. 💗

Tumhare saath share kiye hue aise hi little moments mere liye special hain. I don't want to rush through them. I want to notice them, appreciate them and be present in them.

Thank you for making some ordinary days feel a little more colourful. I hope main bhi tumhari life mein comfort, laughter aur kindness add kar paaun. Bas itna sa wish hai, meri sweethearttt. 💗`
    },
    {
      title: "You deserve the softest love",
      text: `Meri pyaari Lakshitaaa 💗

You deserve a kind of love that doesn't make you question your worth. A love that listens, respects your no, celebrates your wins, understands your quiet days and gives you room to grow. I want to keep learning how to show care in that way.

Main perfect nahi hoon, aur kabhi kabhi mujhse mistakes bhi hongi. But I want to own them, communicate honestly and make an effort instead of assuming I know everything. Tumhari feelings mere liye important hain, babby. Always. 💗`
    },
    {
      title: "A note for your dreams",
      text: `Meri ambitious si babbyyy, yeh letter tumhare dreams ke naam. 💗

I hope tum woh sab achieve karo jiske liye tum mehnat karti ho. I hope tum naye experiences lo, naye places dekho, naye skills seekho aur apne aap par proud feel karo. Tumhari identity sirf kisi relationship tak limited nahi hai — tumhari apni beautiful duniya, goals aur possibilities hain.

Main tumhe grow karte hue dekhna chahta hoon, cheer karna chahta hoon, aur tumhari achievements par genuinely khush hona chahta hoon. Keep shining, meri cutieee. The world has so much waiting for you. 💗`
    },
    {
      title: "Our silly little memories",
      text: `Oiii meri penguinnn, kabhi kabhi humari sabse funny memories woh hoti hain jo plan hi nahi hoti. 💗

Random conversations, unexpected jokes, chhoti si teasing, silly nicknames aur woh moments jahan hum khud hi apni baaton par hasne lagte hain. I hope hum aise hi aur memories banayein — simple, genuine and full of laughter.

Life hamesha cinematic nahi hoti, and that's okay. Mujhe real moments pasand hain, jahan hum dono apne aap ho sakein. Thank you for every little memory so far, meri betu. 💗`
    },
    {
      title: "When words fall short",
      text: `Meri babbyjaann, kabhi kabhi words sach mein kam pad jaate hain. 💗

Main "I love you" bolta hoon, but uske peeche itni saari feelings hoti hain — care, admiration, gratitude, excitement, respect, affection aur tumhari khushi ke liye ek genuine wish. I may not always express everything perfectly, but I hope my actions slowly show what my words are trying to say.

Tumhe kabhi guess karne ki zaroorat na pade ki tumhari baat suni ja rahi hai ya nahi. I want to keep communicating clearly and lovingly. I loveeeee youuu, meri jaan. 💗`
    },
    {
      title: "A little reminder: you're enough",
      text: `Meri sweetheart, ek baat yaad rakhna: tum already enough ho. 💗

Tumhe kisi aur jaisa banne ki zaroorat nahi, har kisi ko impress karne ki zaroorat nahi, aur har din productive ya perfect hone ki bhi zaroorat nahi. Tum ek human ho, with moods, dreams, strengths, doubts and so many lovely little qualities.

Please apne aap se softly baat kiya karo. Apni achievements celebrate karna, mistakes se seekhna, aur rest ko guilt ke bina lena. I hope you always see how valuable you are, meri Lakshitaaa. 💗`
    },
    {
      title: "My favourite goodnight wish",
      text: `Goodnighttt meri cutuuu babbyyy 🌙💗

I hope tumhari raat peaceful ho, mind halka ho, aur kal ka din tumhare liye kuch achha lekar aaye. Agar aaj ka din tiring tha toh please thoda rest karna. Agar achha tha toh uski khushi enjoy karna. And if it was somewhere in between, that's okay too.

Sending you a forehead kiss in imagination, a warm huggg and lots of pyaar. Sweet dreams meri jaan, meri betuuu, meri penguinnn. 💗`
    },
    {
      title: "I am cheering for you",
      text: `Meri malkinnn, main tumhare liye cheer kar raha hoon — even for the little wins that nobody else notices. 💗

Aaj tumne kuch difficult complete kiya, apne liye stand liya, kisi problem ko face kiya, ya bas ek hard day get through kiya — all of it counts. I hope tum khud ko credit dena seekho.

Tumhari happiness, confidence aur peace important hain. Keep going at your own pace. Main chahta hoon tum apni life ko apne tareeke se beautiful banao. Proud of you, babby. 💗`
    },
    {
      title: "A promise to keep learning",
      text: `Meri jaan, main tumse ek simple sa promise karna chahta hoon. 💗

Main yeh promise nahi karunga ki main kabhi galti nahi karunga, kyunki main bhi seekh raha hoon. But I want to keep listening, keep communicating, apologise when I am wrong, respect your boundaries and never treat your feelings casually.

I want our conversations to feel safe, our laughter to feel natural, and our memories to feel honest. We both deserve kindness. Thank you for being you, meri cutieee. 💗`
    },
    {
      title: "The last letter, not the last feeling",
      text: `Meri sabse pyaari Lakshitaaa, yeh last letter hai, but meri taraf se pyaar aur good wishes ka end nahi. 💗

Agar tumne yahaan tak read kiya, toh thank youuu meri babbyjaann. Maine har section mein thoda sa apna dil rakha hai — kabhi silly words mein, kabhi long paragraphs mein, kabhi photos ke through. I hope tumhe is little website mein warmth feel hui ho.

I love your smile, your individuality, your dreams and all the little things that make you you. Keep being curious, keep laughing, keep growing and keep choosing what makes you happy. No pressure, just genuine affection.

Hamesha khush rehna meri betuuu. Sending infinite hugs and pyaar. I loveeeee youuu sooooo muchhh. 💗

With all my love,
Your Rishuuu 💗`
    }
  ];

  // Put a photo in each main section.
  function setPhoto(id, index) {
    const img = document.getElementById(id);
    if (img) img.src = photos[index % photos.length];
  }

  setPhoto("heroPhoto", 0);
  setPhoto("welcomePhoto", 5);
  setPhoto("promisePhoto", 18);
  setPhoto("finalPhoto", photos.length - 1);

  // LETTER NAVIGATION: every letter gets its own photo.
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

    letterNumber.textContent = `LETTER ${number} / ${total}`;
    letterCounter.textContent = `${number} / ${total}`;
    letterTitle.textContent = item.title;
    letterText.textContent = item.text;

    letterPhoto.src = photos[(currentLetter + 1) % photos.length];
    letterPhotoCaption.textContent = `A little memory for letter ${number} 💗`;

    prevButton.disabled = currentLetter === 0;
    nextButton.disabled = currentLetter === letters.length - 1;

    prevButton.style.opacity = prevButton.disabled ? ".35" : "1";
    nextButton.style.opacity = nextButton.disabled ? ".35" : "1";

    document.querySelectorAll(".letter-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === currentLetter);
    });
  }

  letters.forEach((letter, index) => {
    const dot = document.createElement("button");
    dot.className = "letter-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Open letter ${index + 1}`);
    dot.addEventListener("click", () => showLetter(index));
    dotsContainer.appendChild(dot);
  });

  prevButton.addEventListener("click", () => showLetter(currentLetter - 1));
  nextButton.addEventListener("click", () => showLetter(currentLetter + 1));
  showLetter(0);

  // GALLERY: show all 50 uploaded pictures.
  const photoGrid = document.getElementById("photoGrid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  let currentPhoto = 0;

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

  function openLightbox(index) {
    currentPhoto = index;
    updateLightbox();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function updateLightbox() {
    lightboxImage.src = photos[currentPhoto];
    lightboxCaption.textContent =
      `A little moment · ${currentPhoto + 1} / ${photos.length}`;
  }

  function previousPhoto() {
    currentPhoto = (currentPhoto - 1 + photos.length) % photos.length;
    updateLightbox();
  }

  function nextPhoto() {
    currentPhoto = (currentPhoto + 1) % photos.length;
    updateLightbox();
  }

  document.getElementById("closeLightbox")
    .addEventListener("click", closeLightbox);

  document.getElementById("lightboxPrev")
    .addEventListener("click", previousPhoto);

  document.getElementById("lightboxNext")
    .addEventListener("click", nextPhoto);

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("open")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") previousPhoto();
    if (event.key === "ArrowRight") nextPhoto();
  });

  // BACKGROUND MUSIC: one song throughout the website.
  const music = document.getElementById("bgMusic");
  const musicButton = document.getElementById("musicButton");
  let musicPlaying = false;

  musicButton.addEventListener("click", async () => {
    if (!musicPlaying) {
      try {
        await music.play();
        musicPlaying = true;
        musicButton.textContent = "♫ Pause our song";
      } catch (error) {
        musicButton.textContent = "Music unavailable — check file";
        console.error("Audio playback failed:", error);
      }
    } else {
      music.pause();
      musicPlaying = false;
      musicButton.textContent = "♫ Play our song";
    }
  });

  music.addEventListener("pause", () => {
    if (musicPlaying && !music.ended) return;
    musicPlaying = false;
    musicButton.textContent = "♫ Play our song";
  });

  // FLOATING STARS.
  const stars = document.getElementById("stars");

  for (let i = 0; i < 65; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    stars.appendChild(star);
  }

  // FLOATING HEARTS.
  const heartLayer = document.getElementById("floatingHearts");

  function addHeart() {
    const heart = document.createElement("span");
    heart.className = "heart-float";
    heart.textContent = ["♡", "💗", "♥"][Math.floor(Math.random() * 3)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${12 + Math.random() * 17}px`;
    heart.style.animationDuration = `${9 + Math.random() * 8}s`;

    heartLayer.appendChild(heart);
    setTimeout(() => heart.remove(), 18000);
  }

  for (let i = 0; i < 8; i++) {
    setTimeout(addHeart, i * 700);
  }

  setInterval(addHeart, 1800);

});
