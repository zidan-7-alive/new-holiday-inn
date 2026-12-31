/* ==========================================================================
   New Holiday Inn Restaurant — Interactive Logic (Concept Design)
   Strictly uses supplied data only. Zero invented reviews, hours, or items.
   ========================================================================== */

(() => {
  'use strict';

  const PHONE_RAW = '+8801911290033';
  const PHONE_DISPLAY = '+880 1911-290033';
  const WA_LINK = `https://wa.me/8801911290033?text=${encodeURIComponent(
    'Hello New Holiday Inn Restaurant, I would like to place an order.'
  )}`;

  // Confirmed prices with matching demo photos and descriptions until owner sends final assets
  const SET_MENUS = [
    { id: 'set-1', num: 1, price: 240, slotId: 'IMG-02', photo: 'assets/set-1.webp', descKey: 'set1Desc', tagKey: 'tagLowest' },
    { id: 'set-2', num: 2, price: 265, slotId: 'IMG-03', photo: 'assets/set-2.webp', descKey: 'set2Desc', tagKey: null },
    { id: 'set-3', num: 3, price: 260, slotId: 'IMG-04', photo: 'assets/set-3.webp', descKey: 'set3Desc', tagKey: null },
    { id: 'set-4', num: 4, price: 270, slotId: 'IMG-05', photo: 'assets/set-4.webp', descKey: 'set4Desc', tagKey: null },
    { id: 'set-6', num: 6, price: 300, slotId: 'IMG-06', photo: 'assets/set-6.webp', descKey: 'set6Desc', tagKey: 'tagTopSet' }
  ];

  const SPOTLIGHT_ITEMS = [
    {
      id: 'sig-burger',
      category: 'burgers',
      price: 320,
      slotId: 'IMG-07',
      photo: null,
      reverse: false,
      nameKey: 'burgerName',
      tagKey: 'burgerTag',
      descKey: 'burgerDesc',
      slotHintKey: 'burgerSlotHint'
    },
    {
      id: 'chicken-noodles',
      category: 'chinese',
      price: 380,
      slotId: 'IMG-08',
      photo: 'assets/hero-noodles.webp',
      reverse: true,
      nameKey: 'noodlesName',
      tagKey: 'noodlesTag',
      descKey: 'noodlesDesc',
      slotHintKey: 'noodlesSlotHint'
    }
  ];

  // Bilingual dictionary (English / Bangla)
  const I18N = {
    en: {
      skipToContent: 'Skip to content',
      conceptLabel: 'Concept design',
      conceptNote: 'Awaiting owner approval',
      conceptDetails: 'Missing info',
      brandShort: 'New Holiday Inn',
      brandFull: 'New Holiday Inn Restaurant',
      brandSub: 'Savar · 2nd Floor',
      navSets: 'Set Menus',
      navMenu: 'Full Menu',
      navSpace: 'Photo Spot',
      navVisit: 'Visit',

      heroLine1: 'Good food,',
      heroLine2: 'fair price.',
      heroSubtitle: 'Fast food & Chinese in Savar',
      heroViewMenu: 'View menu',
      footerTagline: 'Good food, fair price',

      setsEyebrow: '01 / Set Menus',
      setsHeading: 'Pick by budget',
      setsLead: 'Five generous combos built for evening hangouts. Tap any photo to preview your own shot.',
      filterAll: 'All sets',
      filterUnder260: 'Under Tk 260',
      filterUnder270: 'Up to Tk 265',
      filterFrom270: 'Tk 270 – 300',
      setsFootnote: 'Demo photos & dish pairings shown for concept preview. Confirm exact set contents and Set 5 availability when calling.',
      setsEmpty: 'No set menus match this filter.',
      setLabel: 'Set',
      setSlotHint: 'Overhead set tray shot',
      set1Desc: 'Egg fried rice, 2 pcs crispy fried chicken, sautéed vegetables & coleslaw.',
      set2Desc: 'Vegetable fried rice, chili chicken gravy, crispy drumstick & corn soup.',
      set3Desc: 'Smoky fried rice, 4 pcs sesame glazed wings, golden fries & garlic dip.',
      set4Desc: 'Egg fried rice, crispy wontons, honey garlic chicken & sautéed broccoli.',
      set6Desc: 'Egg fried rice, cashew pepper chicken, 2 pcs crispy chicken, spring rolls & thick soup.',
      setOrderCta: 'Call to order',
      setVerifiedPrice: 'Combo',
      tagLowest: 'Best value',
      tagTopSet: 'Deluxe platter',
      tapToPreview: 'Preview photo',

      menuEyebrow: '02 / Full Menu',
      menuHeading: 'What’s on the board',
      menuLead: 'Freshly prepared Chinese platters, wok noodles, and fast food favourites.',
      menuCurrencyNote: 'All prices in Bangladeshi Taka (Tk)',
      tabAll: 'All',
      tabSets: 'Set Menus',
      tabBurgers: 'Burgers',
      tabChinese: 'Chinese',
      tabMore: 'Drinks & More',

      groupSpotlight: 'Signature Plates',
      groupSets: 'Set Meals',
      groupBurgers: 'Burgers & Fast Food',
      groupChinese: 'Chinese & Noodles',
      groupMore: 'Additional Categories',
      itemsUnit: 'items',
      itemUnit: 'item',

      burgerName: 'Signature Burger',
      burgerTag: 'Fast Food',
      burgerDesc: 'Crispy spiced chicken fillet, melted cheddar, crisp lettuce & house sauce on a toasted bun.',
      burgerSlotHint: 'Photo coming from owner',

      noodlesName: 'Chicken Noodles',
      noodlesTag: 'Chinese',
      noodlesDesc: 'Wok-tossed chicken noodles with charred scallions, toasted sesame seeds & sliced green chili.',
      noodlesSlotHint: 'Steaming bowl of chicken noodles',

      orderViaPhone: 'Order by phone',
      pendingTitle: 'Drinks, starters & full menu card',
      pendingBody: 'Ask us on WhatsApp or by phone for today’s drinks, sides, and seasonal specials while the full printed menu is being updated.',
      pendingBoxBtn: 'Ask on WhatsApp',

      galleryEyebrow: '03 / Photo Spot & Swing',
      galleryHeading: 'Stay a little longer',
      galleryLead: 'A dedicated corner and swing for evening hangouts and photos. Every frame below is reserved for authentic photography from the restaurant.',
      galleryTip: 'Owner preview: tap any placeholder frame to drop a local photo and see how it fits.',
      slotSwingTitle: 'The Swing Corner',
      slotSwingHint: 'Vertical shot in evening lights',
      capSwing: 'Swing photo spot — pending owner photo',
      slotAmbienceTitle: 'Seating & Night Atmosphere',
      slotAmbienceHint: 'Wide view of tables during dinner rush',
      capAmbience: 'Main dining floor — pending owner photo',
      slotBackdropTitle: 'Photo Wall',
      slotBackdropHint: 'Close framing of backdrop wall',
      capBackdrop: 'Photo wall — pending owner photo',
      slotDetailTitle: 'Table & Lighting',
      slotDetailHint: 'Warm lamp detail or signage',
      capDetail: 'Lighting detail — pending owner photo',

      visitEyebrow: '04 / Visit Us',
      visitHeading: 'Find us on the 2nd floor',
      mapPinLabel: 'Chowrongi Super Market · 2F',
      mapDisclaimer: 'Schematic map — exact map pin to be confirmed',
      fullAddress: 'Shop 70/71, Chowrongi Super Market (2nd floor), Savar',
      openMaps: 'Open in Google Maps',
      copyAddress: 'Copy address',
      directionsHeading: 'How to reach the 2nd floor',
      dirStep1: 'Enter Chowrongi Super Market in Savar.',
      dirStep2: 'Head up to the 2nd floor (exact stair or lift landmark to be confirmed).',
      dirStep3: 'Look for Shop 70/71 — New Holiday Inn Restaurant.',
      hoursHeading: 'Opening hours',
      hoursPending: 'To be confirmed by the owner',
      hoursNote: 'We haven’t invented opening or closing times. Call before visiting to check today’s schedule.',
      phoneHeading: 'Call directly',
      copyBtn: 'Copy',

      footerDisclaimer: 'This website is an unapproved concept preview. Real food and venue photography, opening hours, item descriptions, Set 5 availability, and the Foodpanda store link are awaiting owner confirmation.',

      barCall: 'Call',
      barWhatsApp: 'WhatsApp',
      barFoodpanda: 'Foodpanda',

      fpTitle: 'Foodpanda link pending',
      fpBody: 'The official Foodpanda store URL has not been provided yet. Order directly by phone or WhatsApp, or open Foodpanda Bangladesh to search Savar.',
      fpCall: 'Call +880 1911-290033',
      fpOpenSite: 'Open Foodpanda.com.bd',

      toastAddressCopied: 'Address copied',
      toastPhoneCopied: 'Phone number copied',
      toastCopyFailed: 'Copy unavailable — please copy manually',
      toastPhotoLoaded: 'Local preview photo loaded (not uploaded anywhere)'
    },
    bn: {
      skipToContent: 'মূল অংশে যান',
      conceptLabel: 'কনসেপ্ট ডিজাইন',
      conceptNote: 'মালিকের অনুমোদনের অপেক্ষায়',
      conceptDetails: 'অবাকি তথ্য',
      brandShort: 'নিউ হলিডে ইন',
      brandFull: 'নিউ হলিডে ইন রেস্টুরেন্ট',
      brandSub: 'সাভার · ২য় তলা',
      navSets: 'সেট মেনু',
      navMenu: 'পুরো মেনু',
      navSpace: 'ফটো স্পট',
      navVisit: 'ঠিকানা',

      heroLine1: 'ভালো খাবার,',
      heroLine2: 'সাশ্রয়ী দাম।',
      heroSubtitle: 'সাভারে ফাস্ট ফুড ও চাইনিজ',
      heroViewMenu: 'মেনু দেখুন',
      footerTagline: 'ভালো খাবার, সাশ্রয়ী দাম',

      setsEyebrow: '০১ / সেট মেনু',
      setsHeading: 'বাজেট অনুযায়ী বেছে নিন',
      setsLead: 'সন্ধ্যার আড্ডার জন্য পাঁচটি দারুণ কম্বো। যেকোনো ছবিতে ট্যাপ করে নিজের ছবি দিয়ে প্রিভিউ করুন।',
      filterAll: 'সব সেট',
      filterUnder260: '৳২৬০-এর নিচে',
      filterUnder270: '৳২৬৫ পর্যন্ত',
      filterFrom270: '৳২৭০ – ৳৩০০',
      setsFootnote: 'কনসেপ্ট প্রিভিউয়ের জন্য ডেমো ছবি ও বিবরণ দেখানো হয়েছে। কল করে সঠিক আইটেম ও সেট ৫-এর প্রাপ্যতা নিশ্চিত করুন।',
      setsEmpty: 'এই ফিল্টারে কোনো সেট মেনু নেই।',
      setLabel: 'সেট',
      setSlotHint: 'সেট ট্রের পরিষ্কার ছবি দিন',
      set1Desc: 'এগ ফ্রাইড রাইস, ২ পিস ক্রিস্পি ফ্রাইড চিকেন, সটেড ভেজিটেবল ও কোলস্ল।',
      set2Desc: 'ভেজিটেবল ফ্রাইড রাইস, চিলি চিকেন গ্রেভি, ক্রিস্পি ড্রামস্টিক ও কর্ন সুপ।',
      set3Desc: 'স্মোকি ফ্রাইড রাইস, ৪ পিস গ্লেজড সিসেমি উইংস, ফ্রাইজ ও গার্লিক ডিপ।',
      set4Desc: 'এগ ফ্রাইড রাইস, ক্রিস্পি ওন্টন, হানি গার্লিক চিকেন ও সটেড ব্রকলি।',
      set6Desc: 'এগ ফ্রাইড রাইস, ক্যাশু পেপার চিকেন, ২ পিস ফ্রাইড চিকেন, স্প্রিং রোল ও থিক সুপ।',
      setOrderCta: 'কল করে অর্ডার',
      setVerifiedPrice: 'কম্বো',
      tagLowest: 'সেরা ভ্যালু',
      tagTopSet: 'ডিলাক্স প্ল্যাটার',
      tapToPreview: 'ছবি বসিয়ে দেখুন',

      menuEyebrow: '০২ / পুরো মেনু',
      menuHeading: 'আজকের তালিকা',
      menuLead: 'টাটকা চাইনিজ প্ল্যাটার, ওয়াক নুডলস ও জনপ্রিয় ফাস্ট ফুড আইটেম।',
      menuCurrencyNote: 'সকল দাম বাংলাদেশি টাকায় (৳)',
      tabAll: 'সব',
      tabSets: 'সেট মেনু',
      tabBurgers: 'বার্গার',
      tabChinese: 'চাইনিজ',
      tabMore: 'ড্রিংকস ও অন্যান্য',

      groupSpotlight: 'বিশেষ আইটেম',
      groupSets: 'সেট মিল',
      groupBurgers: 'বার্গার ও ফাস্ট ফুড',
      groupChinese: 'চাইনিজ ও নুডলস',
      groupMore: 'অতিরিক্ত ক্যাটাগরি',
      itemsUnit: 'টি আইটেম',
      itemUnit: 'টি আইটেম',

      burgerName: 'সিগনেচার বার্গার',
      burgerTag: 'ফাস্ট ফুড',
      burgerDesc: 'ক্রিস্পি স্পাইসড চিকেন ফিলে, মেল্টেড চেডার, লেটুস ও হাউস সসসহ টোস্টেড বান।',
      burgerSlotHint: 'আসল ছবি শীঘ্রই আসছে',

      noodlesName: 'চিকেন নুডলস',
      noodlesTag: 'চাইনিজ',
      noodlesDesc: 'চার্ড স্প্রিং অনিয়ন, ভাজা তিল ও কাঁচামরিচসহ ওয়াকে টস করা চিকেন নুডলস।',
      noodlesSlotHint: 'ধোঁয়া ওঠা চিকেন নুডলসের ছবি',

      orderViaPhone: 'ফোনে অর্ডার',
      pendingTitle: 'ড্রিংকস, স্টার্টার ও পুরো মেনু কার্ড',
      pendingBody: 'আজকের ড্রিংকস, সাইড ডিশ ও অন্যান্য আইটেম জানতে কল করুন অথবা হোয়াটসঅ্যাপে মেসেজ দিন।',
      pendingBoxBtn: 'হোয়াটসঅ্যাপে জিজ্ঞেস করুন',

      galleryEyebrow: '০৩ / ফটো স্পট ও দোলনা',
      galleryHeading: 'আরও একটু সময় কাটান',
      galleryLead: 'সন্ধ্যার আড্ডা ও ছবির জন্য আলাদা কর্নার ও দোলনা। রেস্টুরেন্টের আসল ছবি পাওয়া গেলে নিচের ফ্রেমগুলোতে বসানো হবে।',
      galleryTip: 'মালিকের প্রিভিউ: যেকোনো প্লেসহোল্ডার ফ্রেমে ট্যাপ করে নিজের ছবি দিয়ে দেখে নিন।',
      slotSwingTitle: 'দোলনা কর্নার',
      slotSwingHint: 'রাতের আলোয় লম্বালম্বি ছবি',
      capSwing: 'দোলনা ফটো স্পট — আসল ছবি বাকি',
      slotAmbienceTitle: 'বসার জায়গা ও রাতের পরিবেশ',
      slotAmbienceHint: 'সন্ধ্যার ভিড়ে টেবিলের ওয়াইড শট',
      capAmbience: 'মূল ডাইনিং এরিয়া — আসল ছবি বাকি',
      slotBackdropTitle: 'ফটো ওয়াল',
      slotBackdropHint: 'ব্যাকড্রপ দেয়ালের কাছের ছবি',
      capBackdrop: 'ফটো ওয়াল — আসল ছবি বাকি',
      slotDetailTitle: 'টেবিল ও আলো',
      slotDetailHint: 'ল্যাম্প বা সাইনবোর্ডের ডিটেইল',
      capDetail: 'লাইটিং ডিটেইল — আসল ছবি বাকি',

      visitEyebrow: '০৪ / চলে আসুন',
      visitHeading: '২য় তলায় আমাদের ঠিকানা',
      mapPinLabel: 'চৌরঙ্গী সুপার মার্কেট · ২য় তলা',
      mapDisclaimer: 'নমুনা ম্যাপ — সঠিক পিন মালিকের দ্বারা যাচাই বাকি',
      fullAddress: 'দোকান ৭০/৭১, চৌরঙ্গী সুপার মার্কেট (২য় তলা), সাভার',
      openMaps: 'গুগল ম্যাপে খুলুন',
      copyAddress: 'ঠিকানা কপি',
      directionsHeading: '২য় তলায় যাওয়ার নির্দেশনা',
      dirStep1: 'সাভারের চৌরঙ্গী সুপার মার্কেটে প্রবেশ করুন।',
      dirStep2: '২য় তলায় উঠে যান (সিঁড়ি বা লিফটের নির্দিষ্ট ল্যান্ডমার্ক নিশ্চিত বাকি)।',
      dirStep3: 'দোকান ৭০/৭১ — নিউ হলিডে ইন রেস্টুরেন্ট খুঁজুন।',
      hoursHeading: 'খোলার সময়',
      hoursPending: 'মালিকের কাছ থেকে নিশ্চিত করা বাকি',
      hoursNote: 'আমরা কোনো কাল্পনিক সময় দিইনি। যাওয়ার আগে কল করে আজকের সময় জেনে নিন।',
      phoneHeading: 'সরাসরি কল করুন',
      copyBtn: 'কপি',

      footerDisclaimer: 'এটি অনুমোদনের আগের একটি কনসেপ্ট প্রিভিউ। আসল ছবি, খোলার সময়, খাবারের বিবরণ, সেট ৫-এর প্রাপ্যতা ও ফুডপান্ডা লিংক মালিকের অনুমোদনের অপেক্ষায়।',

      barCall: 'কল',
      barWhatsApp: 'হোয়াটসঅ্যাপ',
      barFoodpanda: 'ফুডপান্ডা',

      fpTitle: 'ফুডপান্ডা লিংক এখনো দেওয়া হয়নি',
      fpBody: 'অফিসিয়াল ফুডপান্ডা স্টোর লিংক পাওয়া যায়নি। সরাসরি কল বা হোয়াটসঅ্যাপে অর্ডার করুন, অথবা ফুডপান্ডা বাংলাদেশে গিয়ে সাভার সার্চ করুন।',
      fpCall: 'কল করুন +880 1911-290033',
      fpOpenSite: 'Foodpanda.com.bd খুলুন',

      toastAddressCopied: 'ঠিকানা কপি হয়েছে',
      toastPhoneCopied: 'ফোন নম্বর কপি হয়েছে',
      toastCopyFailed: 'কপি করা যায়নি — অনুগ্রহ করে ম্যানুয়ালি কপি করুন',
      toastPhotoLoaded: 'প্রিভিউ ছবি দেখানো হচ্ছে (কোথাও আপলোড হয়নি)'
    }
  };

  const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

  let currentLang = 'en';
  let currentBudget = 'all';
  let currentCategory = 'all';
  let activePreviewSlot = null;
  let toastTimer = null;

  // Store local owner preview images in memory by slot ID so re-renders keep them
  const localPreviews = new Map();

  // DOM refs
  const setsTrack = document.getElementById('sets-track');
  const setsCounter = document.getElementById('sets-counter');
  const setsPrev = document.getElementById('sets-prev');
  const setsNext = document.getElementById('sets-next');
  const menuPanels = document.getElementById('menu-panels');
  const menuTablist = document.getElementById('menu-tablist');
  const tabIndicator = document.getElementById('tab-indicator');
  const fpModal = document.getElementById('fp-modal');
  const fpOpenBtn = document.getElementById('bar-foodpanda');
  const fpCloseBtn = document.getElementById('fp-close');
  const fileInput = document.getElementById('photo-preview-input');
  const toastEl = document.getElementById('toast');

  function toDigits(value) {
    const str = String(value);
    if (currentLang !== 'bn') return str;
    return str.replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
  }

  function formatPrice(amount) {
    return currentLang === 'bn' ? `৳ ${toDigits(amount)}` : `Tk ${amount}`;
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function pad2(n) {
    const s = String(n).padStart(2, '0');
    return currentLang === 'bn' ? toDigits(s) : s;
  }

  function getFilteredSets() {
    switch (currentBudget) {
      case 'under260':
        return SET_MENUS.filter((s) => s.price < 260);
      case 'under270':
        return SET_MENUS.filter((s) => s.price <= 265);
      case 'from270':
        return SET_MENUS.filter((s) => s.price >= 270);
      default:
        return SET_MENUS;
    }
  }

  function cameraIconSvg() {
    return `<svg class="photo-slot__icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`;
  }

  function arrowRightSvg() {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
  }

  function renderSetShowcase(animate = false) {
    const items = getFilteredSets();

    if (!items.length) {
      setsTrack.innerHTML = `<p class="sets-empty">${t('setsEmpty')}</p>`;
      setsCounter.textContent = `${pad2(0)} / ${pad2(0)}`;
      setsPrev.disabled = true;
      setsNext.disabled = true;
      return;
    }

    setsTrack.innerHTML = items
      .map((item, idx) => {
        const photoSrc = localPreviews.get(item.slotId) || item.photo;
        const tagHtml = item.tagKey
          ? `<span class="set-slide__tag">${t(item.tagKey)}</span>`
          : '';
        const enterClass = animate ? 'is-entering' : '';
        const delayStyle = animate ? `style="animation-delay:${idx * 45}ms"` : '';
        return `
          <article class="set-slide ${enterClass}" ${delayStyle} data-set-id="${item.id}">
            <div class="set-slide__media">
              ${tagHtml}
              <div class="photo-slot set-slide__photo ${photoSrc ? 'has-photo' : ''}" data-slot-id="${item.slotId}" role="button" tabindex="0" aria-label="${t('setLabel')} ${toDigits(item.num)} photo — tap to preview your own">
                <img class="photo-slot__img" ${photoSrc ? `src="${photoSrc}" alt="${t('setLabel')} ${toDigits(item.num)}" loading="lazy"` : 'alt="" hidden'}>
                <span class="crop-mark crop-mark--tl" aria-hidden="true"></span>
                <span class="crop-mark crop-mark--br" aria-hidden="true"></span>
                <div class="photo-slot__content">
                  ${cameraIconSvg()}
                  <span class="photo-slot__label">${t('setLabel')} ${toDigits(item.num)}</span>
                  <span class="photo-slot__action">${t('tapToPreview')}</span>
                </div>
              </div>
              <span class="set-slide__price-tag price-num">${formatPrice(item.price)}</span>
            </div>
            <div class="set-slide__body">
              <div class="set-slide__head">
                <h3 class="set-slide__name">${t('setLabel')} ${toDigits(item.num)}</h3>
                <span class="set-slide__meta">${t('setVerifiedPrice')}</span>
              </div>
              <p class="set-slide__pending">${t(item.descKey)}</p>
              <a href="tel:${PHONE_RAW}" class="set-slide__cta" id="order-${item.id}">
                <span>${t('setOrderCta')}</span>
                ${arrowRightSvg()}
              </a>
            </div>
          </article>
        `;
      })
      .join('');

    setsTrack.scrollTo({ left: 0, behavior: 'auto' });
    updateCarouselState();
  }

  function updateCarouselState() {
    const slides = setsTrack.querySelectorAll('.set-slide');
    const total = slides.length;
    if (!total) {
      setsCounter.textContent = `${pad2(0)} / ${pad2(0)}`;
      setsPrev.disabled = true;
      setsNext.disabled = true;
      return;
    }

    const slideWidth = slides[0].getBoundingClientRect().width + 16;
    const rawIdx = Math.round(setsTrack.scrollLeft / Math.max(1, slideWidth));
    const current = Math.min(total - 1, Math.max(0, rawIdx));

    setsCounter.textContent = `${pad2(current + 1)} / ${pad2(total)}`;
    setsPrev.disabled = setsTrack.scrollLeft <= 4;
    const maxScroll = setsTrack.scrollWidth - setsTrack.clientWidth - 4;
    setsNext.disabled = setsTrack.scrollLeft >= maxScroll;
  }

  function scrollCarousel(direction) {
    const slide = setsTrack.querySelector('.set-slide');
    const step = slide ? slide.getBoundingClientRect().width + 16 : 280;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setsTrack.scrollBy({ left: direction * step, behavior: reduced ? 'auto' : 'smooth' });
  }

  function renderSpotlightCard(item) {
    const photoSrc = localPreviews.get(item.slotId) || item.photo;
    const reverseClass = item.reverse ? 'spotlight--reverse' : '';
    return `
      <article class="spotlight ${reverseClass}">
        <div class="photo-slot photo-slot--light spotlight__media ${photoSrc ? 'has-photo' : ''}" data-slot-id="${item.slotId}" role="button" tabindex="0" aria-label="${t(item.nameKey)} photo — tap to preview your own">
          <img class="photo-slot__img" ${photoSrc ? `src="${photoSrc}" alt="${t(item.nameKey)}" loading="lazy"` : 'alt="" hidden'}>
          <span class="crop-mark crop-mark--tl" aria-hidden="true"></span>
          <span class="crop-mark crop-mark--br" aria-hidden="true"></span>
          <div class="photo-slot__content">
            ${cameraIconSvg()}
            <span class="photo-slot__label">${t(item.nameKey)}</span>
            <span class="photo-slot__hint">${t(item.slotHintKey)}</span>
            <span class="photo-slot__action">${t('tapToPreview')}</span>
          </div>
        </div>
        <div class="spotlight__body">
          <span class="spotlight__tag">${t(item.tagKey)}</span>
          <div class="spotlight__head">
            <h3 class="spotlight__title">${t(item.nameKey)}</h3>
            <span class="spotlight__price price-num">${formatPrice(item.price)}</span>
          </div>
          <p class="spotlight__desc">${t(item.descKey)}</p>
          <a href="tel:${PHONE_RAW}" class="spotlight__order">
            <span>${t('orderViaPhone')} · ${PHONE_DISPLAY}</span>
            ${arrowRightSvg()}
          </a>
        </div>
      </article>
    `;
  }

  function renderLedgerRow(item) {
    const photoSrc = localPreviews.get(item.slotId) || item.photo;
    return `
      <div class="ledger-row">
        <div class="photo-slot photo-slot--light ledger-row__thumb ${photoSrc ? 'has-photo' : ''}" data-slot-id="${item.slotId}" role="button" tabindex="0" aria-label="${t('setLabel')} ${toDigits(item.num)} thumbnail">
          <img class="photo-slot__img" ${photoSrc ? `src="${photoSrc}" alt="${t('setLabel')} ${toDigits(item.num)}" loading="lazy"` : 'alt="" hidden'}>
          <div class="photo-slot__content">
            <span class="photo-slot__id">${toDigits(item.num)}</span>
          </div>
        </div>
        <div class="ledger-row__text">
          <div class="ledger-row__title-line">
            <h3 class="ledger-row__name">${t('setLabel')} ${toDigits(item.num)}</h3>
            <span class="ledger-row__dots" aria-hidden="true"></span>
          </div>
          <p class="ledger-row__sub">${t(item.descKey)}</p>
        </div>
        <span class="ledger-row__price price-num">${formatPrice(item.price)}</span>
      </div>
    `;
  }

  function renderPendingBox() {
    return `
      <div class="pending-menu-box">
        <h3 class="pending-menu-box__title">${t('pendingTitle')}</h3>
        <p class="pending-menu-box__text">${t('pendingBody')}</p>
        <div>
          <a href="${WA_LINK}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost-dark btn--sm">${t('pendingBoxBtn')}</a>
        </div>
      </div>
    `;
  }

  function renderMenuPanel() {
    const countText = (n) => `${toDigits(n)} ${n === 1 ? t('itemUnit') : t('itemsUnit')}`;
    let html = '';

    if (currentCategory === 'all') {
      html = `
        <div class="menu-panel" id="panel-all" role="tabpanel" aria-labelledby="tab-all">
          <div class="menu-group">
            <div class="menu-group__label">
              <span>${t('groupSpotlight')}</span>
              <span class="menu-group__count">${countText(SPOTLIGHT_ITEMS.length)}</span>
            </div>
            <div class="spotlight-stack">
              ${SPOTLIGHT_ITEMS.map(renderSpotlightCard).join('')}
            </div>
          </div>

          <div class="menu-group">
            <div class="menu-group__label">
              <span>${t('groupSets')}</span>
              <span class="menu-group__count">${countText(SET_MENUS.length)}</span>
            </div>
            <div class="ledger-list">
              ${SET_MENUS.map(renderLedgerRow).join('')}
            </div>
          </div>

          ${renderPendingBox()}
        </div>
      `;
    } else if (currentCategory === 'sets') {
      html = `
        <div class="menu-panel" id="panel-sets" role="tabpanel" aria-labelledby="tab-sets">
          <div class="menu-group">
            <div class="menu-group__label">
              <span>${t('groupSets')}</span>
              <span class="menu-group__count">${countText(SET_MENUS.length)}</span>
            </div>
            <div class="ledger-list">
              ${SET_MENUS.map(renderLedgerRow).join('')}
            </div>
          </div>
          <p class="pending-menu-box__text" style="margin-top:16px">${t('setsFootnote')}</p>
        </div>
      `;
    } else if (currentCategory === 'burgers') {
      const list = SPOTLIGHT_ITEMS.filter((i) => i.category === 'burgers');
      html = `
        <div class="menu-panel" id="panel-burgers" role="tabpanel" aria-labelledby="tab-burgers">
          <div class="menu-group">
            <div class="menu-group__label">
              <span>${t('groupBurgers')}</span>
              <span class="menu-group__count">${countText(list.length)}</span>
            </div>
            <div class="spotlight-stack">
              ${list.map(renderSpotlightCard).join('')}
            </div>
          </div>
          ${renderPendingBox()}
        </div>
      `;
    } else if (currentCategory === 'chinese') {
      const list = SPOTLIGHT_ITEMS.filter((i) => i.category === 'chinese');
      html = `
        <div class="menu-panel" id="panel-chinese" role="tabpanel" aria-labelledby="tab-chinese">
          <div class="menu-group">
            <div class="menu-group__label">
              <span>${t('groupChinese')}</span>
              <span class="menu-group__count">${countText(list.length)}</span>
            </div>
            <div class="spotlight-stack">
              ${list.map((i) => renderSpotlightCard({ ...i, reverse: false })).join('')}
            </div>
          </div>
          ${renderPendingBox()}
        </div>
      `;
    } else {
      html = `
        <div class="menu-panel" id="panel-more" role="tabpanel" aria-labelledby="tab-more">
          <div class="menu-group">
            <div class="menu-group__label">
              <span>${t('groupMore')}</span>
              <span class="menu-group__count">—</span>
            </div>
            ${renderPendingBox()}
          </div>
        </div>
      `;
    }

    menuPanels.innerHTML = html;
  }

  function moveTabIndicator() {
    const activeTab = menuTablist.querySelector('.menu-tab.is-active');
    if (!activeTab || !tabIndicator) return;
    tabIndicator.style.width = `${activeTab.offsetWidth}px`;
    tabIndicator.style.transform = `translateX(${activeTab.offsetLeft}px)`;
  }

  function applyStaticTranslations() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[currentLang][key]) {
        el.textContent = I18N[currentLang][key];
      }
    });

    document.querySelectorAll('[data-price]').forEach((el) => {
      const price = Number(el.getAttribute('data-price'));
      if (!Number.isNaN(price)) {
        el.textContent = formatPrice(price);
      }
    });

    document.title =
      currentLang === 'bn'
        ? 'নিউ হলিডে ইন রেস্টুরেন্ট — সাভার (কনসেপ্ট ডিজাইন)'
        : 'New Holiday Inn Restaurant — Savar (Concept Design)';
  }

  function setLanguage(lang) {
    currentLang = lang === 'bn' ? 'bn' : 'en';
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('data-lang', currentLang);

    try {
      localStorage.setItem('nhi-lang', currentLang);
    } catch (_) {
      // Ignore storage failures in restricted contexts
    }

    document.querySelectorAll('.lang-toggle__btn').forEach((btn) => {
      const active = btn.getAttribute('data-set-lang') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    applyStaticTranslations();
    renderSetShowcase(false);
    renderMenuPanel();

    // Wait one frame for Bangla font metrics before repositioning underline
    requestAnimationFrame(moveTabIndicator);
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast(successMsg);
        return;
      }
      throw new Error('Clipboard API unavailable');
    } catch (_) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(successMsg);
      } catch (__) {
        showToast(t('toastCopyFailed'));
      }
    }
  }

  function applyLocalPreviewToSlots(slotId, dataUrl) {
    localPreviews.set(slotId, dataUrl);
    document.querySelectorAll(`.photo-slot[data-slot-id="${slotId}"]`).forEach((slot) => {
      const img = slot.querySelector('.photo-slot__img');
      if (img) {
        img.src = dataUrl;
        img.alt = `Local preview for ${slotId}`;
        img.hidden = false;
      }
      slot.classList.add('has-photo');
    });
  }

  function setupEvents() {
    // Language toggle
    document.getElementById('lang-toggle').addEventListener('click', (e) => {
      const btn = e.target.closest('.lang-toggle__btn');
      if (!btn) return;
      const lang = btn.getAttribute('data-set-lang');
      if (lang && lang !== currentLang) {
        setLanguage(lang);
      }
    });

    // Budget filter chips
    document.getElementById('budget-filter').addEventListener('click', (e) => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;
      currentBudget = chip.getAttribute('data-budget') || 'all';

      document.querySelectorAll('.filter-chip').forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });

      renderSetShowcase(true);
    });

    // Carousel arrows & scroll tracking
    setsPrev.addEventListener('click', () => scrollCarousel(-1));
    setsNext.addEventListener('click', () => scrollCarousel(1));
    setsTrack.addEventListener('scroll', () => requestAnimationFrame(updateCarouselState), {
      passive: true
    });

    // Menu category tabs
    menuTablist.addEventListener('click', (e) => {
      const tab = e.target.closest('.menu-tab');
      if (!tab) return;
      const nextCat = tab.getAttribute('data-category');
      if (!nextCat || nextCat === currentCategory) return;

      currentCategory = nextCat;
      menuTablist.querySelectorAll('.menu-tab').forEach((tEl) => {
        const active = tEl === tab;
        tEl.classList.toggle('is-active', active);
        tEl.setAttribute('aria-selected', String(active));
      });

      moveTabIndicator();
      renderMenuPanel();

      // Scroll tab into comfortable view on narrow screens
      tab.scrollIntoView({ behavior: 'auto', inline: 'center', block: 'nearest' });
    });

    // Copy buttons
    document.getElementById('copy-address-btn').addEventListener('click', () => {
      copyText(t('fullAddress'), t('toastAddressCopied'));
    });
    document.getElementById('copy-phone-btn').addEventListener('click', () => {
      copyText(PHONE_DISPLAY, t('toastPhoneCopied'));
    });

    // Foodpanda modal
    function openFpModal() {
      fpModal.hidden = false;
      fpCloseBtn.focus();
    }
    function closeFpModal() {
      fpModal.hidden = true;
      fpOpenBtn.focus();
    }
    fpOpenBtn.addEventListener('click', openFpModal);
    fpCloseBtn.addEventListener('click', closeFpModal);
    fpModal.addEventListener('click', (e) => {
      if (e.target === fpModal) closeFpModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !fpModal.hidden) closeFpModal();
    });

    // Click any photo placeholder to test locally with an owner photo
    function triggerSlotPicker(target) {
      const slot = target.closest('.photo-slot[data-slot-id]');
      if (!slot) return;
      activePreviewSlot = slot.getAttribute('data-slot-id');
      fileInput.value = '';
      fileInput.click();
    }

    document.addEventListener('click', (e) => {
      if (e.target.closest('a, button:not(.photo-slot)')) return;
      triggerSlotPicker(e.target);
    });

    document.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('photo-slot')) {
        e.preventDefault();
        triggerSlotPicker(e.target);
      }
    });

    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file || !activePreviewSlot) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (typeof ev.target.result === 'string') {
          applyLocalPreviewToSlots(activePreviewSlot, ev.target.result);
          showToast(t('toastPhotoLoaded'));
        }
      };
      reader.readAsDataURL(file);
    });

    // Recalculate underline & carousel on resize
    window.addEventListener('resize', () => {
      requestAnimationFrame(() => {
        moveTabIndicator();
        updateCarouselState();
      });
    });
  }

  function setupScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -28px 0px' }
    );

    els.forEach((el) => observer.observe(el));
  }

  function setupScrollChrome() {
    const header = document.getElementById('site-header');
    const bottomBar = document.getElementById('bottom-bar');

    function updateChrome() {
      const y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle('is-scrolled', y > 40);
      if (bottomBar) bottomBar.classList.toggle('is-visible', y > 120);
    }

    updateChrome();
    window.addEventListener('scroll', () => requestAnimationFrame(updateChrome), {
      passive: true
    });
  }

  function init() {
    let savedLang = 'en';
    try {
      const stored = localStorage.getItem('nhi-lang');
      if (stored === 'bn' || stored === 'en') savedLang = stored;
    } catch (_) {
      // Ignore storage failures
    }

    setupEvents();
    setupScrollChrome();
    setLanguage(savedLang);
    setupScrollReveal();

    // Reposition tab indicator once webfonts settle
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        moveTabIndicator();
        updateCarouselState();
      });
    }
  }

  init();
})();
