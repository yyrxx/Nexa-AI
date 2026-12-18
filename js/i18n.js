/* ==========================================================================
   Unknown Chat — Internationalisation
   Complete English and Arabic dictionaries. All UI text is addressed by key;
   dynamic values are interpolated with {{name}} placeholders.
   ========================================================================== */

(function (global) {
  "use strict";

  var STORAGE_KEY = "unknown.lang";
  var SUPPORTED = ["en", "ar"];

  var dict = {
    en: {
      "meta.home.title": "Unknown — Talk to a Stranger",
      "meta.home.description": "Meet someone new on Unknown, a private anonymous chat platform. No account, no name, no chat history. Choose English or Arabic and start a real-time conversation with a random stranger.",
      "meta.chat.title": "Chat — Unknown",
      "meta.chat.description": "Chat in real time with a random stranger on Unknown. Skip, report, or leave whenever you want.",
      "meta.settings.title": "Settings — Unknown",
      "meta.settings.description": "Choose your language, theme, and notification preferences on Unknown.",
      "meta.privacy.title": "Privacy Policy — Unknown",
      "meta.privacy.description": "How Unknown handles data, messages, reports, and technical information.",
      "meta.notfound.title": "Page Not Found — Unknown",
      "meta.notfound.description": "The page you are looking for could not be found.",

      "brand.name": "Unknown",
      "brand.tagline": "Talk to a stranger",

      "common.loading": "Loading...",
      "common.back": "Back",
      "common.close": "Close",
      "common.cancel": "Cancel",
      "common.confirm": "Confirm",
      "common.save": "Save",
      "common.retry": "Try again",
      "common.online": "Online",
      "common.offline": "Offline",
      "common.learn_more": "Learn more",
      "common.version": "Version",

      "lang.eyebrow": "Welcome",
      "lang.choose_title": "Choose your language",
      "lang.choose_subtitle": "Pick the language you want to use. You can change it later in settings.",
      "lang.english_native": "Continue in English",
      "lang.arabic_native": "المتابعة بالعربية",
      "lang.note": "No account. No name. Just a conversation.",
      "lang.current": "English",
      "lang.switch": "Change language",
      "lang.saved": "Language saved.",
      "lang.gate_title": "Choose your language / اختر لغتك",

      "nav.home": "Home",
      "nav.chat": "Chat",
      "nav.settings": "Settings",
      "nav.privacy": "Privacy",
      "nav.start": "Start Chatting",
      "nav.menu": "Menu",
      "nav.close_menu": "Close menu",
      "nav.language": "Change language",
      "nav.online": "Online",
      "nav.skip_to_content": "Skip to main content",

      "home.eyebrow": "Anonymous conversations, real connections",
      "home.titleA": "Meet Someone",
      "home.titleB": "New.",
      "home.description": "Chat with people from around the world without an account or a real name. Pick a language, press start, and begin a real-time conversation with a random stranger. When you are ready for a change, skip and meet someone new in seconds.",
      "home.start": "Start Chatting",
      "home.how_it_works": "How it works",
      "home.trust_no_account": "No account needed",
      "home.trust_no_history": "No chat history saved",
      "home.trust_free": "Free to use",
      "home.stat_online": "People online",
      "home.stat_chatting": "Live conversations",
      "home.stat_waiting": "Waiting to connect",
      "home.stat_accounts": "Accounts required",
      "home.hero_msg1": "Hey! Where are you chatting from?",
      "home.hero_msg2": "Somewhere between midnight and the moon.",
      "home.hero_msg3": "That is the best place to be.",
      "home.hero_input": "Type a message...",
      "home.hero_name": "Stranger #4821",
      "home.float_no_history": "No history saved",
      "home.float_realtime": "Real-time matchmaking",

      "home.features_eyebrow": "Built for privacy",
      "home.features_title": "A conversation, nothing more.",
      "home.features_desc": "Unknown is designed to get out of the way. No profiles, no follower counts, no permanent record of what you said.",
      "home.feature1_title": "No account. No history.",
      "home.feature1_desc": "We do not ask for your email or your name. Start instantly, and close the conversation whenever you want.",
      "home.feature2_title": "Real matchmaking on the server.",
      "home.feature2_desc": "Pairing happens on the backend, so there are no fake numbers and no simulated conversations. You are matched with a real available person.",
      "home.feature3_title": "Private by design.",
      "home.feature3_desc": "Messages are routed in real time and are not saved to a database. Rooms are removed from memory when a conversation ends.",

      "home.how_eyebrow": "How it works",
      "home.how_title": "Three steps to a new conversation.",
      "home.how_desc": "No sign-up forms, no waiting rooms, no complicated setup.",
      "home.step1_title": "Choose your language",
      "home.step1_desc": "The interface starts in English or Arabic, with a complete right-to-left layout for Arabic.",
      "home.step2_title": "Start chatting",
      "home.step2_desc": "Press start and wait a moment while the server finds an available stranger for you.",
      "home.step3_title": "Talk and skip",
      "home.step3_desc": "Send messages, watch the typing indicator, and skip to someone new whenever you feel like it.",

      "home.safety_eyebrow": "Safety first",
      "home.safety_title": "Privacy is not an extra feature. It is the foundation.",
      "home.safety_desc": "You should never have to trade your personal information for a simple conversation. Unknown keeps the experience minimal, gives you control over every chat, and makes it easy to leave or report abuse.",
      "home.safety_item1_title": "No account required",
      "home.safety_item1_desc": "Enter directly without registration or an email address.",
      "home.safety_item2_title": "No chat history stored",
      "home.safety_item2_desc": "Messages live in server memory only while the conversation is active.",
      "home.safety_item3_title": "Report and block tools",
      "home.safety_item3_desc": "Report abusive behavior and block the person immediately.",
      "home.panel_title": "Your session",
      "home.panel_subtitle": "A quick look at how Unknown works",
      "home.panel_row1": "Identity",
      "home.panel_row1_value": "Anonymous",
      "home.panel_row2": "Chat history",
      "home.panel_row2_value": "Not stored",
      "home.panel_row3": "Transport",
      "home.panel_row3_value": "HTTPS in production",
      "home.panel_row4": "Reporting",
      "home.panel_row4_value": "Always available",

      "home.cta_title": "Ready to meet someone new?",
      "home.cta_desc": "No registration, no long wait. Just you, a stranger, and a conversation that might turn into something good.",
      "home.cta_button": "Start Chatting Now",

      "footer.tagline": "Random conversations without an account. Built for privacy and speed.",
      "footer.product": "Product",
      "footer.legal": "Legal",
      "footer.home": "Home",
      "footer.chat": "Chat",
      "footer.settings": "Settings",
      "footer.privacy": "Privacy Policy",
      "footer.safety": "Safety",
      "footer.rights": "All rights reserved.",
      "footer.built": "Built for private conversations.",
      "footer.note": "Hosting infrastructure may process technical data such as IP addresses to run and protect the service.",

      "chat.title": "Chat — Unknown",
      "chat.waiting_name": "Waiting for a stranger",
      "chat.ready": "Ready when you are",
      "chat.stranger": "Stranger #{{number}}",
      "chat.you": "You",
      "chat.online": "Online",
      "chat.reconnecting": "Reconnecting...",
      "chat.offline": "Offline",
      "chat.typing": "Stranger is typing...",
      "chat.input_placeholder": "Type a message...",
      "chat.input_aria": "Message",
      "chat.send": "Send",
      "chat.skip": "Skip",
      "chat.end": "End",
      "chat.report": "Report",
      "chat.skip_confirm_title": "Skip to someone new?",
      "chat.skip_confirm_desc": "This conversation will end and we will immediately look for someone else for you.",
      "chat.skip_confirm_button": "Skip now",
      "chat.end_confirm_title": "End this conversation?",
      "chat.end_confirm_desc": "The conversation will close for both people. You can start a new one anytime.",
      "chat.end_confirm_button": "End conversation",
      "chat.report_title": "Report this person",
      "chat.report_desc": "Tell us what happened. The person will not know you reported them, and you can block them to end the conversation.",
      "chat.report_reason_label": "Reason",
      "chat.report_reason_placeholder": "Choose a reason",
      "chat.report_details_label": "Additional details (optional)",
      "chat.report_details_placeholder": "Briefly describe what happened...",
      "chat.report_block": "Block this person and end the conversation",
      "chat.report_submit": "Send report",
      "chat.report_success": "Report sent. Thank you for helping keep the community safe.",
      "chat.report_blocked": "Reported and blocked. The conversation has ended.",
      "chat.reason_harassment": "Harassment or bullying",
      "chat.reason_spam": "Spam or advertising",
      "chat.reason_sexual": "Sexual content",
      "chat.reason_hate": "Hate speech",
      "chat.reason_threats": "Threats or violence",
      "chat.reason_other": "Other",
      "chat.empty_title": "No conversation yet",
      "chat.empty_desc": "Press the button below and the server will find someone available. No account needed.",
      "chat.find_stranger": "Find a stranger",
      "chat.searching_title": "Looking for someone new...",
      "chat.searching_desc": "You will be connected automatically when someone is available. Stay on this page.",
      "chat.searching_position": "You are #{{position}} in the queue",
      "chat.searching_online": "{{count}} people online now",
      "chat.cancel_search": "Cancel search",
      "chat.ended_you_skipped": "You skipped the conversation.",
      "chat.ended_skipped": "The stranger moved on to someone new.",
      "chat.ended_left": "The stranger left the conversation.",
      "chat.ended_disconnected": "The stranger disconnected.",
      "chat.ended_you_left": "You ended the conversation.",
      "chat.ended_blocked": "The stranger has been blocked.",
      "chat.ended_generic": "The conversation has ended.",
      "chat.ended_title_skipped": "Conversation ended",
      "chat.ended_title_left": "The stranger left",
      "chat.ended_title_disconnected": "Connection lost",
      "chat.ended_title_you_left": "Conversation ended",
      "chat.ended_title_blocked": "Blocked and reported",
      "chat.ended_title_generic": "Conversation ended",
      "chat.find_new": "Find someone new",
      "chat.back_home": "Back to home",
      "chat.connection_lost": "Connection lost. Reconnecting...",
      "chat.connection_restored": "Connection restored.",
      "chat.partner_reconnecting": "The stranger is reconnecting...",
      "chat.partner_online": "The stranger is back online.",
      "chat.system_matched": "You are now chatting with Stranger #{{number}}",
      "chat.safety_title": "Stay safe",
      "chat.safety_tip1": "Do not share personal information such as your full name, address, phone number, or accounts.",
      "chat.safety_tip2": "Do not open links or files from people you do not know.",
      "chat.safety_tip3": "If you feel uncomfortable, end the chat and report them immediately.",
      "chat.info_title": "Conversation",
      "chat.info_status": "Status",
      "chat.info_messages": "Messages",
      "chat.info_privacy": "Messages are delivered in real time and are not saved to a database. The conversation is removed from memory when it ends.",
      "chat.status_idle": "Idle",
      "chat.status_searching": "Searching...",
      "chat.status_chatting": "In a conversation",
      "chat.status_ended": "Ended",
      "chat.status_connecting": "Connecting...",
      "chat.report_required": "Please choose a reason for the report.",
      "chat.report_details_too_long": "Details are too long. Maximum {{max}} characters.",
      "chat.enter_hint": "Enter to send · Shift + Enter for a new line",
      "chat.char_count": "{{count}} / {{max}}",
      "chat.session_replaced": "This conversation was opened in another window.",
      "chat.server_error": "Something went wrong on the server. Please try again.",
      "chat.not_connected": "You are not connected to the server.",
      "chat.not_in_chat": "You are not in an active conversation.",
      "chat.no_partner": "There is no one to report.",
      "chat.already_chatting": "You are already in a conversation.",
      "chat.rate_limited": "You are sending messages too quickly. Wait {{seconds}} seconds.",
      "chat.message_too_long": "Message is too long. Maximum {{max}} characters.",
      "chat.empty_message": "You cannot send an empty message.",
      "chat.invalid_reason": "Invalid report reason.",
      "chat.details_too_long": "Details are too long.",
      "chat.invalid_input": "Invalid input.",
      "chat.send_failed": "Could not send the message.",
      "chat.connected_toast": "You are connected to someone new.",
      "chat.searching_toast": "Looking for someone...",
      "chat.left_toast": "Search cancelled.",
      "chat.partner_left_toast": "The stranger left the conversation.",
      "chat.partner_skipped_toast": "The stranger skipped to someone new.",
      "chat.partner_disconnected_toast": "The stranger disconnected.",
      "chat.reconnecting_toast": "Connection lost. Reconnecting...",
      "chat.report_sent_toast": "Report sent.",
      "chat.blocked_toast": "The person was blocked.",
      "chat.queue_left_toast": "Search cancelled.",

      "settings.title": "Settings",
      "settings.subtitle": "Control language, appearance, and notifications. Everything is stored on your device only.",
      "settings.language_title": "Language",
      "settings.language_desc": "Choose the interface language. Layout direction switches automatically between English and Arabic.",
      "settings.theme_title": "Appearance",
      "settings.theme_desc": "Three dark palettes designed for visual comfort.",
      "settings.theme_obsidian": "Obsidian",
      "settings.theme_obsidian_desc": "Deep black with violet and cyan accents.",
      "settings.theme_midnight": "Midnight",
      "settings.theme_midnight_desc": "Deep navy with electric blue accents.",
      "settings.theme_violet": "Violet",
      "settings.theme_violet_desc": "Royal violet with pink accents.",
      "settings.notifications_title": "Notifications",
      "settings.notifications_desc": "Control alerts during conversations.",
      "settings.sound": "Message sound",
      "settings.sound_desc": "Play a short tone when a new message arrives.",
      "settings.desktop": "Browser notifications",
      "settings.desktop_desc": "Show a notification when the page is in the background.",
      "settings.desktop_denied": "Browser notification permission was denied.",
      "settings.desktop_granted": "Browser notifications enabled.",
      "settings.desktop_unsupported": "This browser does not support notifications.",
      "settings.privacy_title": "Privacy",
      "settings.privacy_desc": "We do not require an account or store chat history. Learn how we handle data.",
      "settings.privacy_link": "Read the privacy policy",
      "settings.data_title": "Your local data",
      "settings.data_desc": "Language, theme, and notification settings are stored in localStorage on your device. You can reset them anytime.",
      "settings.reset_title": "Reset preferences",
      "settings.reset_desc": "Restores the default theme and notification settings. Language stays the same.",
      "settings.reset_button": "Reset",
      "settings.reset_confirm_title": "Reset preferences?",
      "settings.reset_confirm_desc": "Saved theme, sound, and notification settings on this device will be removed.",
      "settings.reset_confirm_button": "Reset",
      "settings.reset_done": "Preferences reset.",
      "settings.saved": "Settings saved.",
      "settings.language_changed": "Language changed.",
      "settings.sound_test": "Message sound enabled.",
      "settings.notifications_on": "Notifications enabled.",
      "settings.notifications_off": "Notifications disabled.",
      "settings.privacy_bullet1": "No account required",
      "settings.privacy_bullet2": "No chat history in the database",
      "settings.privacy_bullet3": "Report and block anytime",

      "privacy.title": "Privacy Policy",
      "privacy.subtitle": "How Unknown handles data, what it stores, and what it does not.",
      "privacy.updated": "Last updated: December 2026",
      "privacy.toc_title": "Contents",
      "privacy.s1_title": "Overview",
      "privacy.s1_p1": "Unknown is designed to be a simple, private random chat. You do not need an account, and we do not ask for your name, email address, or phone number.",
      "privacy.s1_p2": "This policy explains what data is processed when you use the site, why, and how you can control it.",
      "privacy.s1_p3": "By using the site, you agree to the practices described here.",
      "privacy.s2_title": "What we do not collect",
      "privacy.s2_p1": "We do not require registration and we do not build personal profiles.",
      "privacy.s2_p2": "We do not sell data or use advertising trackers.",
      "privacy.s2_li1": "Your name, email address, or phone number",
      "privacy.s2_li2": "Your contacts or precise location",
      "privacy.s2_li3": "Chat history in a database",
      "privacy.s2_li4": "Advertising identifiers or third-party tracking cookies",
      "privacy.s3_title": "Technical data",
      "privacy.s3_p1": "Like almost any internet service, our hosting infrastructure may process basic technical data such as your IP address, connection time, browser type, and operating system in order to deliver the service and protect it from abuse.",
      "privacy.s3_p2": "We do not use this data to identify you personally, and we do not link it to the content of your conversations.",
      "privacy.s3_p3": "IP addresses may be processed temporarily for rate limiting and abuse prevention. IP addresses are not stored in the chat database.",
      "privacy.s4_title": "Messages and conversations",
      "privacy.s4_p1": "Messages are routed in real time over a Socket.IO connection between the two participants only. Messages are not saved to a database.",
      "privacy.s4_p2": "The most recent 100 messages are held temporarily in server memory during the conversation only, to support reconnection. When the conversation ends or the reconnection grace period expires, the room and its messages are removed from memory.",
      "privacy.s4_li1": "Only the two participants can receive messages from the room",
      "privacy.s4_li2": "A third user cannot join a conversation room",
      "privacy.s4_li3": "Messages are deleted when the conversation closes",
      "privacy.s5_title": "Reports and blocking",
      "privacy.s5_p1": "When you report someone, we store the report reason, any optional details, keyed SHA-256 hashes of both anonymous session tokens, and the time of the report. We do not store the raw session token.",
      "privacy.s5_p2": "Blocking prevents the blocked person from being matched with you again. Report records are kept for moderation and abuse prevention.",
      "privacy.s5_p3": "We do not reveal the reporter's identity to the reported person.",
      "privacy.s6_title": "Local storage",
      "privacy.s6_p1": "We use localStorage to remember your language, theme, sound, and notification preferences on your device. We do not use it to store messages.",
      "privacy.s6_p2": "You can clear this data through your browser settings or with the reset preferences button on the settings page.",
      "privacy.s6_p3": "We use sessionStorage to keep a temporary random session token, which is removed when you close the tab.",
      "privacy.s7_title": "Security",
      "privacy.s7_p1": "When deployed behind a TLS-terminating reverse proxy, the site uses HTTPS, security headers such as Content Security Policy, input validation, message length limits, and rate limiting.",
      "privacy.s7_p2": "No system is completely secure. Avoid sharing sensitive personal information with people you do not know.",
      "privacy.s7_p3": "IP-based rate limits may be applied to prevent spam and flooding. They are not used to build profiles.",
      "privacy.s8_title": "Your choices and contact",
      "privacy.s8_p1": "You can use the site without providing any personal data. You can clear local storage at any time, end any conversation immediately, and report abusive behavior.",
      "privacy.s8_p2": "If you operate this deployment, add your contact details here before making it public.",
      "privacy.s8_p3": "We may update this policy when features change. The updated date will appear at the top of this page.",
      "privacy.highlight_title": "In plain terms",
      "privacy.highlight_body": "We do not require an account and we do not store your chats in a database. However, hosting infrastructure may see technical data such as your IP address to run and protect the service. We do not claim the site is completely anonymous at the technical level.",

      "notfound.eyebrow": "Error 404",
      "notfound.title": "Lost in the unknown?",
      "notfound.desc": "The page you are looking for does not exist, or maybe it vanished somewhere between the messages.",
      "notfound.home": "Back to home",
      "notfound.chat": "Start chatting",
      "notfound.settings": "Settings",

      "toast.language_saved": "Language saved.",
      "toast.settings_saved": "Settings saved.",
      "toast.offline": "You are offline.",
      "toast.online": "You are back online.",
      "toast.reset_done": "Preferences reset.",
      "toast.report_sent": "Report sent.",
      "toast.blocked": "Person blocked.",
      "toast.sound_on": "Message sound on.",
      "toast.sound_off": "Message sound off.",
      "toast.notifications_on": "Notifications on.",
      "toast.notifications_off": "Notifications off.",
      "toast.permission_denied": "Notification permission denied.",

      "aria.open_menu": "Open menu",
      "aria.close_menu": "Close menu",
      "aria.language": "Change language",
      "aria.report": "Report this person",
      "aria.skip": "Skip to someone new",
      "aria.end": "End conversation",
      "aria.send": "Send message",
      "aria.close_modal": "Close dialog",
      "aria.logo": "Unknown — Home",
      "aria.theme": "Choose theme",
      "aria.sound": "Message sound",
      "aria.notifications": "Browser notifications"
    },

    ar: {
      "meta.home.title": "Unknown — تحدث مع مجهول",
      "meta.home.description": "قابل شخصًا جديدًا على Unknown، منصة محادثات عشوائية خاصة. بلا حساب، بلا اسم، وبلا سجل محادثات. اختر الإنجليزية أو العربية وابدأ محادثة فورية مع شخص غريب.",
      "meta.chat.title": "المحادثة — Unknown",
      "meta.chat.description": "تحدث في الوقت الحقيقي مع شخص غريب على Unknown. تخطَّ أو أبلغ أو غادر متى شئت.",
      "meta.settings.title": "الإعدادات — Unknown",
      "meta.settings.description": "اختر لغتك ومظهرك وتفضيلات الإشعارات على Unknown.",
      "meta.privacy.title": "سياسة الخصوصية — Unknown",
      "meta.privacy.description": "كيف يتعامل Unknown مع البيانات والرسائل والإبلاغات والمعلومات التقنية.",
      "meta.notfound.title": "الصفحة غير موجودة — Unknown",
      "meta.notfound.description": "الصفحة التي تبحث عنها غير موجودة.",

      "brand.name": "مجهول",
      "brand.tagline": "تحدث مع مجهول",

      "common.loading": "جارٍ التحميل...",
      "common.back": "رجوع",
      "common.close": "إغلاق",
      "common.cancel": "إلغاء",
      "common.confirm": "تأكيد",
      "common.save": "حفظ",
      "common.retry": "حاول مرة أخرى",
      "common.online": "متصل",
      "common.offline": "غير متصل",
      "common.learn_more": "اعرف المزيد",
      "common.version": "الإصدار",

      "lang.eyebrow": "مرحبًا",
      "lang.choose_title": "اختر لغتك",
      "lang.choose_subtitle": "اختر اللغة التي تريد استخدامها. يمكنك تغييرها لاحقًا من الإعدادات.",
      "lang.english_native": "Continue in English",
      "lang.arabic_native": "المتابعة بالعربية",
      "lang.note": "بلا حساب. بلا اسم. مجرد محادثة.",
      "lang.current": "العربية",
      "lang.switch": "تغيير اللغة",
      "lang.saved": "تم حفظ اللغة.",
      "lang.gate_title": "اختر لغتك / Choose your language",

      "nav.home": "الرئيسية",
      "nav.chat": "المحادثة",
      "nav.settings": "الإعدادات",
      "nav.privacy": "الخصوصية",
      "nav.start": "ابدأ المحادثة",
      "nav.menu": "القائمة",
      "nav.close_menu": "إغلاق القائمة",
      "nav.language": "تغيير اللغة",
      "nav.online": "متصل",
      "nav.skip_to_content": "الانتقال إلى المحتوى",

      "home.eyebrow": "محادثات مجهولة، وعلاقات حقيقية",
      "home.titleA": "قابل شخصًا",
      "home.titleB": "جديدًا.",
      "home.description": "دردش مع أشخاص من كل أنحاء العالم دون حساب أو اسم حقيقي. اختر اللغة، اضغط زر البدء، وابدأ محادثة فورية مع شخص غريب. وعندما تريد التغيير، اضغط تخطي وقابل شخصًا جديدًا خلال ثوانٍ.",
      "home.start": "ابدأ المحادثة",
      "home.how_it_works": "كيف يعمل الموقع",
      "home.trust_no_account": "بلا حساب",
      "home.trust_no_history": "بلا سجل محادثات",
      "home.trust_free": "مجاني للاستخدام",
      "home.stat_online": "متصل الآن",
      "home.stat_chatting": "محادثات نشطة",
      "home.stat_waiting": "بانتظار الاتصال",
      "home.stat_accounts": "حسابات مطلوبة",
      "home.hero_msg1": "مرحبًا! من أين تتحدث؟",
      "home.hero_msg2": "من مكان ما بين منتصف الليل والقمر.",
      "home.hero_msg3": "هذا أجمل مكان لتكون فيه.",
      "home.hero_input": "اكتب رسالة...",
      "home.hero_name": "غريب #4821",
      "home.float_no_history": "بلا سجل محفوظ",
      "home.float_realtime": "مطابقة فورية",

      "home.features_eyebrow": "مصمم للخصوصية",
      "home.features_title": "محادثة، لا أكثر.",
      "home.features_desc": "صُمم Unknown ليبقى بعيدًا عن طريقك. بلا ملفات شخصية، بلا متابعين، وبلا سجل دائم لما قلته.",
      "home.feature1_title": "بلا حساب. بلا سجل.",
      "home.feature1_desc": "لا نطلب بريدك الإلكتروني ولا اسمك. ابدأ فورًا، وأنهِ المحادثة متى شئت.",
      "home.feature2_title": "مطابقة حقيقية من الخادم.",
      "home.feature2_desc": "تتم المطابقة على الخادم، لذلك لا توجد أرقام وهمية ولا محادثات محاكاة. يتم وصلك بشخص حقيقي متاح.",
      "home.feature3_title": "خصوصية في التصميم.",
      "home.feature3_desc": "تُوجَّه الرسائل في الوقت الحقيقي ولا تُحفظ في قاعدة البيانات. تُحذف الغرف من الذاكرة عند انتهاء المحادثة.",

      "home.how_eyebrow": "كيف يعمل الموقع",
      "home.how_title": "ثلاث خطوات نحو محادثة جديدة.",
      "home.how_desc": "بلا نماذج تسجيل، بلا قاعات انتظار، وبلا إعدادات معقدة.",
      "home.step1_title": "اختر لغتك",
      "home.step1_desc": "تبدأ الواجهة بالإنجليزية أو العربية، مع اتجاه كامل من اليمين إلى اليسار للعربية.",
      "home.step2_title": "ابدأ المحادثة",
      "home.step2_desc": "اضغط زر البدء وانتظر لحظات حتى يجد الخادم شخصًا غريبًا متاحًا لك.",
      "home.step3_title": "تحدث وتخطَّ",
      "home.step3_desc": "أرسل الرسائل، تابع مؤشر الكتابة، وتخطَّ إلى شخص جديد متى شعرت بالرغبة.",

      "home.safety_eyebrow": "السلامة أولًا",
      "home.safety_title": "الخصوصية ليست ميزة إضافية. إنها الأساس.",
      "home.safety_desc": "لا ينبغي أن تضطر إلى المقايضة بمعلوماتك الشخصية مقابل محادثة بسيطة. يحافظ Unknown على تجربة بسيطة، ويمنحك التحكم في كل محادثة، ويجعل المغادرة أو الإبلاغ عن الإساءة أمرًا سهلًا.",
      "home.safety_item1_title": "لا حساب مطلوب",
      "home.safety_item1_desc": "ادخل مباشرة دون تسجيل أو بريد إلكتروني.",
      "home.safety_item2_title": "لا سجل محادثات محفوظ",
      "home.safety_item2_desc": "تعيش الرسائل في ذاكرة الخادم فقط أثناء المحادثة النشطة.",
      "home.safety_item3_title": "أدوات إبلاغ وحظر",
      "home.safety_item3_desc": "أبلغ عن السلوك المسيء واحظر الشخص فورًا.",
      "home.panel_title": "جلستك",
      "home.panel_subtitle": "نظرة سريعة على كيفية عمل Unknown",
      "home.panel_row1": "الهوية",
      "home.panel_row1_value": "مجهولة",
      "home.panel_row2": "سجل المحادثات",
      "home.panel_row2_value": "غير محفوظ",
      "home.panel_row3": "النقل",
      "home.panel_row3_value": "HTTPS في الإنتاج",
      "home.panel_row4": "الإبلاغ",
      "home.panel_row4_value": "متاح دائمًا",

      "home.cta_title": "جاهز لمقابلة شخص جديد؟",
      "home.cta_desc": "بلا تسجيل، وبلا انتظار طويل. فقط أنت وشخص غريب ومحادثة قد تتحول إلى شيء جميل.",
      "home.cta_button": "ابدأ المحادثة الآن",

      "footer.tagline": "محادثات عشوائية بلا حساب. مصمم للخصوصية والسرعة.",
      "footer.product": "المنتج",
      "footer.legal": "القانوني",
      "footer.home": "الرئيسية",
      "footer.chat": "المحادثة",
      "footer.settings": "الإعدادات",
      "footer.privacy": "سياسة الخصوصية",
      "footer.safety": "الأمان",
      "footer.rights": "جميع الحقوق محفوظة.",
      "footer.built": "مصمم للمحادثات الخاصة.",
      "footer.note": "قد تعالج البنية التحتية للاستضافة بيانات تقنية مثل عناوين IP لتشغيل الخدمة وحمايتها.",

      "chat.title": "المحادثة — Unknown",
      "chat.waiting_name": "بانتظار شخص غريب",
      "chat.ready": "جاهز عندما تكون جاهزًا",
      "chat.stranger": "غريب #{{number}}",
      "chat.you": "أنت",
      "chat.online": "متصل",
      "chat.reconnecting": "يعيد الاتصال...",
      "chat.offline": "غير متصل",
      "chat.typing": "الشخص الغريب يكتب...",
      "chat.input_placeholder": "اكتب رسالة...",
      "chat.input_aria": "الرسالة",
      "chat.send": "إرسال",
      "chat.skip": "تخطي",
      "chat.end": "إنهاء",
      "chat.report": "إبلاغ",
      "chat.skip_confirm_title": "تخطي إلى شخص جديد؟",
      "chat.skip_confirm_desc": "ستنتهي المحادثة الحالية وسنبحث لك عن شخص آخر فورًا.",
      "chat.skip_confirm_button": "تخطي الآن",
      "chat.end_confirm_title": "إنهاء المحادثة؟",
      "chat.end_confirm_desc": "ستُغلق المحادثة للطرفين. يمكنك بدء محادثة جديدة في أي وقت.",
      "chat.end_confirm_button": "إنهاء المحادثة",
      "chat.report_title": "الإبلاغ عن هذا الشخص",
      "chat.report_desc": "أخبرنا بما حدث. لن يعرف الشخص أنك أبلغت عنه، ويمكنك حظره لإنهاء المحادثة.",
      "chat.report_reason_label": "السبب",
      "chat.report_reason_placeholder": "اختر سببًا",
      "chat.report_details_label": "تفاصيل إضافية (اختياري)",
      "chat.report_details_placeholder": "صف ما حدث بإيجاز...",
      "chat.report_block": "احظر هذا الشخص وأنهِ المحادثة",
      "chat.report_submit": "إرسال الإبلاغ",
      "chat.report_success": "تم إرسال الإبلاغ. شكرًا لمساعدتك في الحفاظ على المجتمع آمنًا.",
      "chat.report_blocked": "تم الإبلاغ والحظر. انتهت المحادثة.",
      "chat.reason_harassment": "مضايقة أو تنمر",
      "chat.reason_spam": "رسائل مزعجة أو إعلانات",
      "chat.reason_sexual": "محتوى جنسي غير مناسب",
      "chat.reason_hate": "خطاب كراهية",
      "chat.reason_threats": "تهديدات أو عنف",
      "chat.reason_other": "سبب آخر",
      "chat.empty_title": "لا توجد محادثة بعد",
      "chat.empty_desc": "اضغط الزر أدناه وسيبحث الخادم عن شخص متاح. لا حاجة إلى حساب.",
      "chat.find_stranger": "ابحث عن شخص غريب",
      "chat.searching_title": "نبحث لك عن شخص جديد...",
      "chat.searching_desc": "سيتم وصلك تلقائيًا عند العثور على شخص متاح. ابقَ في هذه الصفحة.",
      "chat.searching_position": "أنت رقم {{position}} في قائمة الانتظار",
      "chat.searching_online": "{{count}} شخص متصل الآن",
      "chat.cancel_search": "إلغاء البحث",
      "chat.ended_you_skipped": "تخطيت المحادثة.",
      "chat.ended_skipped": "انتقل الشخص الغريب إلى محادثة أخرى.",
      "chat.ended_left": "غادر الشخص الغريب المحادثة.",
      "chat.ended_disconnected": "انقطع اتصال الشخص الغريب.",
      "chat.ended_you_left": "أنهيت المحادثة.",
      "chat.ended_blocked": "تم حظر الشخص الغريب.",
      "chat.ended_generic": "انتهت المحادثة.",
      "chat.ended_title_skipped": "انتهت المحادثة",
      "chat.ended_title_left": "غادر الشخص الغريب",
      "chat.ended_title_disconnected": "انقطع الاتصال",
      "chat.ended_title_you_left": "أنهيت المحادثة",
      "chat.ended_title_blocked": "تم الحظر والإبلاغ",
      "chat.ended_title_generic": "انتهت المحادثة",
      "chat.find_new": "ابحث عن شخص جديد",
      "chat.back_home": "العودة للرئيسية",
      "chat.connection_lost": "انقطع الاتصال. جارٍ إعادة المحاولة...",
      "chat.connection_restored": "تمت استعادة الاتصال.",
      "chat.partner_reconnecting": "الشخص الغريب يعيد الاتصال...",
      "chat.partner_online": "الشخص الغريب متصل الآن.",
      "chat.system_matched": "أنت الآن تتحدث مع غريب #{{number}}",
      "chat.safety_title": "ابقَ آمنًا",
      "chat.safety_tip1": "لا تشارك معلومات شخصية مثل اسمك الكامل أو عنوانك أو رقم هاتفك أو حساباتك.",
      "chat.safety_tip2": "لا تفتح روابط أو ملفات من أشخاص لا تعرفهم.",
      "chat.safety_tip3": "إذا شعرت بعدم الارتياح، أنهِ المحادثة وأبلغ عنه فورًا.",
      "chat.info_title": "المحادثة",
      "chat.info_status": "الحالة",
      "chat.info_messages": "الرسائل",
      "chat.info_privacy": "تُسلَّم الرسائل في الوقت الحقيقي ولا تُحفظ في قاعدة البيانات. تُحذف المحادثة من الذاكرة عند انتهائها.",
      "chat.status_idle": "غير متصل",
      "chat.status_searching": "يبحث...",
      "chat.status_chatting": "في محادثة",
      "chat.status_ended": "انتهت",
      "chat.status_connecting": "يتصل...",
      "chat.report_required": "يرجى اختيار سبب للإبلاغ.",
      "chat.report_details_too_long": "التفاصيل طويلة جدًا. الحد الأقصى {{max}} حرف.",
      "chat.enter_hint": "Enter للإرسال · Shift + Enter لسطر جديد",
      "chat.char_count": "{{count}} / {{max}}",
      "chat.session_replaced": "تم فتح هذه المحادثة في نافذة أخرى.",
      "chat.server_error": "حدث خطأ في الخادم. حاول مرة أخرى.",
      "chat.not_connected": "أنت غير متصل بالخادم.",
      "chat.not_in_chat": "أنت لست في محادثة نشطة.",
      "chat.no_partner": "لا يوجد شخص للإبلاغ عنه.",
      "chat.already_chatting": "أنت بالفعل في محادثة.",
      "chat.rate_limited": "أرسلت رسائل كثيرة بسرعة. انتظر {{seconds}} ثانية.",
      "chat.message_too_long": "الرسالة طويلة جدًا. الحد الأقصى {{max}} حرف.",
      "chat.empty_message": "لا يمكن إرسال رسالة فارغة.",
      "chat.invalid_reason": "سبب الإبلاغ غير صالح.",
      "chat.details_too_long": "التفاصيل طويلة جدًا.",
      "chat.invalid_input": "بيانات غير صالحة.",
      "chat.send_failed": "تعذر إرسال الرسالة.",
      "chat.connected_toast": "تم الاتصال بشخص جديد.",
      "chat.searching_toast": "جارٍ البحث عن شخص...",
      "chat.left_toast": "تم إلغاء البحث.",
      "chat.partner_left_toast": "غادر الشخص الغريب المحادثة.",
      "chat.partner_skipped_toast": "انتقل الشخص الغريب إلى محادثة أخرى.",
      "chat.partner_disconnected_toast": "انقطع اتصال الشخص الغريب.",
      "chat.reconnecting_toast": "انقطع الاتصال. جارٍ إعادة المحاولة...",
      "chat.report_sent_toast": "تم إرسال الإبلاغ.",
      "chat.blocked_toast": "تم حظر الشخص.",
      "chat.queue_left_toast": "تم إلغاء البحث.",

      "settings.title": "الإعدادات",
      "settings.subtitle": "تحكم في اللغة والمظهر والإشعارات. كل شيء محفوظ على جهازك فقط.",
      "settings.language_title": "اللغة",
      "settings.language_desc": "اختر لغة الواجهة. يتم تبديل الاتجاه تلقائيًا بين الإنجليزية والعربية.",
      "settings.theme_title": "المظهر",
      "settings.theme_desc": "ثلاث لوحات داكنة مصممة للراحة البصرية.",
      "settings.theme_obsidian": "أوبسيديان",
      "settings.theme_obsidian_desc": "أسود عميق مع لمسات بنفسجية وسماوية.",
      "settings.theme_midnight": "منتصف الليل",
      "settings.theme_midnight_desc": "أزرق ليلي مع لمسات سماوية.",
      "settings.theme_violet": "بنفسجي",
      "settings.theme_violet_desc": "بنفسجي ملكي مع لمسات وردية.",
      "settings.notifications_title": "الإشعارات",
      "settings.notifications_desc": "تحكم في التنبيهات أثناء المحادثات.",
      "settings.sound": "صوت الرسائل الجديدة",
      "settings.sound_desc": "تشغيل نغمة قصيرة عند وصول رسالة جديدة.",
      "settings.desktop": "إشعارات المتصفح",
      "settings.desktop_desc": "إظهار إشعار عندما تكون الصفحة في الخلفية.",
      "settings.desktop_denied": "تم رفض إذن الإشعارات من المتصفح.",
      "settings.desktop_granted": "تم تفعيل إشعارات المتصفح.",
      "settings.desktop_unsupported": "هذا المتصفح لا يدعم الإشعارات.",
      "settings.privacy_title": "الخصوصية",
      "settings.privacy_desc": "نحن لا نطلب حسابًا ولا نخزن سجل المحادثات. تعرّف على كيفية تعاملنا مع البيانات.",
      "settings.privacy_link": "قراءة سياسة الخصوصية",
      "settings.data_title": "بياناتك المحلية",
      "settings.data_desc": "تُحفظ اللغة والمظهر والإشعارات في localStorage على جهازك. يمكنك إعادة تعيينها في أي وقت.",
      "settings.reset_title": "إعادة تعيين التفضيلات",
      "settings.reset_desc": "يعيد المظهر والإشعارات إلى الوضع الافتراضي. لن تتغير اللغة.",
      "settings.reset_button": "إعادة تعيين",
      "settings.reset_confirm_title": "إعادة تعيين التفضيلات؟",
      "settings.reset_confirm_desc": "سيتم حذف إعدادات المظهر والصوت والإشعارات المحفوظة على هذا الجهاز.",
      "settings.reset_confirm_button": "إعادة التعيين",
      "settings.reset_done": "تمت إعادة تعيين التفضيلات.",
      "settings.saved": "تم حفظ الإعدادات.",
      "settings.language_changed": "تم تغيير اللغة.",
      "settings.sound_test": "تم تشغيل صوت الرسائل.",
      "settings.notifications_on": "تم تفعيل الإشعارات.",
      "settings.notifications_off": "تم إيقاف الإشعارات.",
      "settings.privacy_bullet1": "لا حساب مطلوب",
      "settings.privacy_bullet2": "لا سجل محادثات في قاعدة البيانات",
      "settings.privacy_bullet3": "الإبلاغ والحظر في أي وقت",

      "privacy.title": "سياسة الخصوصية",
      "privacy.subtitle": "كيف يتعامل Unknown مع البيانات، وما الذي يخزنه وما الذي لا يخزنه.",
      "privacy.updated": "آخر تحديث: ديسمبر 2026",
      "privacy.toc_title": "المحتويات",
      "privacy.s1_title": "نظرة عامة",
      "privacy.s1_p1": "صُمم Unknown ليكون محادثة عشوائية بسيطة وخاصة. لا تحتاج إلى حساب، ولا نطلب اسمك أو بريدك الإلكتروني أو رقم هاتفك.",
      "privacy.s1_p2": "توضح هذه السياسة البيانات التي تُعالج عند استخدام الموقع، ولماذا، وكيف يمكنك التحكم فيها.",
      "privacy.s1_p3": "باستخدامك الموقع، فإنك توافق على الممارسات الموضحة هنا.",
      "privacy.s2_title": "ما لا نجمعه",
      "privacy.s2_p1": "لا نطلب تسجيلًا ولا نبني ملفات تعريف شخصية.",
      "privacy.s2_p2": "لا نبيع البيانات ولا نستخدم أدوات تتبّع إعلانية.",
      "privacy.s2_li1": "اسمك أو بريدك الإلكتروني أو رقم هاتفك",
      "privacy.s2_li2": "جهات اتصالك أو موقعك الدقيق",
      "privacy.s2_li3": "سجل المحادثات في قاعدة البيانات",
      "privacy.s2_li4": "معرّفات إعلانية أو ملفات تتبّع من أطراف ثالثة",
      "privacy.s3_title": "البيانات التقنية",
      "privacy.s3_p1": "مثل أي خدمة إنترنت تقريبًا، قد تعالج البنية التحتية للاستضافة بيانات تقنية أساسية مثل عنوان IP ووقت الاتصال ونوع المتصفح ونظام التشغيل، وذلك لتقديم الخدمة وحمايتها من إساءة الاستخدام.",
      "privacy.s3_p2": "لا نستخدم هذه البيانات للتعرف عليك شخصيًا، ولا نربطها بمحتوى محادثاتك.",
      "privacy.s3_p3": "قد تُعالج عناوين IP مؤقتًا لتحديد المعدل ومنع الإساءة. لا تُخزَّن عناوين IP في قاعدة بيانات المحادثات.",
      "privacy.s4_title": "الرسائل والمحادثات",
      "privacy.s4_p1": "تُوجَّه الرسائل في الوقت الحقيقي عبر اتصال Socket.IO بين المشاركين فقط. لا تُحفظ الرسائل في قاعدة البيانات.",
      "privacy.s4_p2": "تُحفظ آخر 100 رسالة مؤقتًا في ذاكرة الخادم أثناء المحادثة فقط، لدعم إعادة الاتصال. عند انتهاء المحادثة أو انتهاء مهلة إعادة الاتصال، تُحذف الغرفة ورسائلها من الذاكرة.",
      "privacy.s4_li1": "المشاركان فقط يمكنهما استلام رسائل الغرفة",
      "privacy.s4_li2": "لا يمكن لمستخدم ثالث الانضمام إلى غرفة المحادثة",
      "privacy.s4_li3": "تُحذف الرسائل عند إغلاق المحادثة",
      "privacy.s5_title": "الإبلاغ والحظر",
      "privacy.s5_p1": "عند الإبلاغ عن شخص، نخزّن سبب الإبلاغ والتفاصيل الاختيارية ومعرّفات مجزأة (SHA-256) لرمزي الجلسة المجهولين ووقت الإبلاغ. لا نخزّن الرمز الأصلي للجلسة.",
      "privacy.s5_p2": "يمنع الحظر مطابقة الشخص المحظور معك مرة أخرى. تُحفظ سجلات الإبلاغ لأغراض المراجعة ومنع الإساءة.",
      "privacy.s5_p3": "لا نكشف هوية المُبلِّغ للشخص المُبلَّغ عنه.",
      "privacy.s6_title": "التخزين المحلي",
      "privacy.s6_p1": "نستخدم localStorage لتذكّر لغتك ومظهرك وصوتك وتفضيلات الإشعارات على جهازك. لا نستخدمه لتخزين الرسائل.",
      "privacy.s6_p2": "يمكنك مسح هذه البيانات من إعدادات المتصفح أو عبر زر إعادة تعيين التفضيلات في صفحة الإعدادات.",
      "privacy.s6_p3": "نستخدم sessionStorage لحفظ رمز جلسة عشوائي مؤقت، ويُحذف عند إغلاق التبويب.",
      "privacy.s7_title": "الأمان",
      "privacy.s7_p1": "عند النشر خلف خادم وكيل عكسي يدعم TLS، يستخدم الموقع HTTPS ورؤوس أمان مثل سياسة أمن المحتوى (CSP)، والتحقق من المدخلات، وحدود طول الرسائل، وتحديد المعدل.",
      "privacy.s7_p2": "لا يوجد نظام آمن بنسبة 100%. تجنّب مشاركة معلومات شخصية حساسة مع أشخاص لا تعرفهم.",
      "privacy.s7_p3": "قد تُطبَّق حدود معدل على مستوى عنوان IP لمنع الرسائل المزعجة والإغراق. لا تُستخدم لبناء ملفات تعريف.",
      "privacy.s8_title": "خياراتك والتواصل",
      "privacy.s8_p1": "يمكنك استخدام الموقع دون تقديم أي بيانات شخصية. يمكنك مسح التخزين المحلي في أي وقت، وإنهاء أي محادثة فورًا، والإبلاغ عن السلوك المسيء.",
      "privacy.s8_p2": "إذا كنت تشغّل هذا الموقع، أضف بيانات التواصل الخاصة بك هنا قبل النشر العام.",
      "privacy.s8_p3": "قد نحدّث هذه السياسة عند تغيير الميزات. سيظهر تاريخ التحديث في أعلى الصفحة.",
      "privacy.highlight_title": "بصراحة",
      "privacy.highlight_body": "لا نطلب حسابًا، ولا نخزن محادثاتك في قاعدة البيانات. لكن البنية التحتية للاستضافة قد ترى بيانات تقنية مثل عنوان IP لتشغيل الخدمة وحمايتها. لا ندّعي أن الموقع مجهول بالكامل على المستوى التقني.",

      "notfound.eyebrow": "خطأ 404",
      "notfound.title": "هل ضللت طريقك في المجهول؟",
      "notfound.desc": "الصفحة التي تبحث عنها غير موجودة، أو ربما اختفت في مكان ما بين الرسائل.",
      "notfound.home": "العودة للرئيسية",
      "notfound.chat": "ابدأ محادثة",
      "notfound.settings": "الإعدادات",

      "toast.language_saved": "تم حفظ اللغة.",
      "toast.settings_saved": "تم حفظ الإعدادات.",
      "toast.offline": "أنت غير متصل بالإنترنت.",
      "toast.online": "عدت إلى الاتصال بالإنترنت.",
      "toast.reset_done": "تمت إعادة تعيين التفضيلات.",
      "toast.report_sent": "تم إرسال الإبلاغ.",
      "toast.blocked": "تم حظر الشخص.",
      "toast.sound_on": "تم تشغيل صوت الرسائل.",
      "toast.sound_off": "تم إيقاف صوت الرسائل.",
      "toast.notifications_on": "تم تفعيل الإشعارات.",
      "toast.notifications_off": "تم إيقاف الإشعارات.",
      "toast.permission_denied": "تم رفض إذن الإشعارات.",

      "aria.open_menu": "فتح القائمة",
      "aria.close_menu": "إغلاق القائمة",
      "aria.language": "تغيير اللغة",
      "aria.report": "الإبلاغ عن هذا الشخص",
      "aria.skip": "تخطي إلى شخص جديد",
      "aria.end": "إنهاء المحادثة",
      "aria.send": "إرسال الرسالة",
      "aria.close_modal": "إغلاق النافذة",
      "aria.logo": "Unknown — الرئيسية",
      "aria.theme": "اختيار المظهر",
      "aria.sound": "صوت الرسائل",
      "aria.notifications": "إشعارات المتصفح"
    }
  };

  var current = null;

  function hasLanguage() {
    return current !== null;
  }

  function getLanguage() {
    return current;
  }

  function langName(lang) {
    return lang === "ar" ? "العربية" : "English";
  }

  function interpolate(text, vars) {
    if (!vars) return text;
    return String(text).replace(/\{\{(\w+)\}\}/g, function (match, name) {
      return Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match;
    });
  }

  function t(key, vars) {
    var lang = current || "en";
    var value = dict[lang] && dict[lang][key];
    if (value === undefined) value = dict.en[key];
    if (value === undefined) return key;
    return interpolate(value, vars);
  }

  function apply(root) {
    if (typeof document === "undefined") return;
    var scope = root || document;
    var nodes = function (selector) {
      return Array.prototype.slice.call(scope.querySelectorAll(selector));
    };

    nodes("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var value = t(key);
      if (value !== key) el.textContent = value;
    });

    nodes("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });

    nodes("[data-i18n-aria-label]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria-label")));
    });

    nodes("[data-i18n-title]").forEach(function (el) {
      el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
    });

    nodes("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });

    nodes("[data-i18n-content]").forEach(function (el) {
      el.setAttribute("content", t(el.getAttribute("data-i18n-content")));
    });

    nodes("[data-current-lang]").forEach(function (el) {
      el.textContent = langName(current || "en");
    });

    nodes("[data-lang-option]").forEach(function (el) {
      var active = el.getAttribute("data-lang-option") === current;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function setLanguage(lang) {
    if (SUPPORTED.indexOf(lang) === -1) return false;
    current = lang;
    try {
      global.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* Storage can be unavailable in private browsing; the UI still works. */
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      apply(document);
      try {
        global.dispatchEvent(new CustomEvent("unknown:languagechange", { detail: { lang: lang } }));
      } catch (error) {
        /* Older browsers without CustomEvent constructor. */
      }
    }
    return true;
  }

  function init() {
    var saved = null;
    try {
      saved = global.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      saved = null;
    }
    if (SUPPORTED.indexOf(saved) !== -1) {
      current = saved;
      if (typeof document !== "undefined") {
        document.documentElement.lang = saved;
        document.documentElement.dir = saved === "ar" ? "rtl" : "ltr";
        apply(document);
      }
    }
    return current;
  }

  function formatTime(timestamp) {
    var lang = current === "ar" ? "ar" : "en-US";
    try {
      return new Intl.DateTimeFormat(lang, { hour: "2-digit", minute: "2-digit" }).format(new Date(timestamp));
    } catch (error) {
      return new Date(timestamp).toLocaleTimeString();
    }
  }

  function formatNumber(value) {
    var lang = current === "ar" ? "ar" : "en-US";
    try {
      return new Intl.NumberFormat(lang).format(Number(value) || 0);
    } catch (error) {
      return String(value);
    }
  }

  global.UnknownI18n = {
    STORAGE_KEY: STORAGE_KEY,
    SUPPORTED: SUPPORTED,
    dict: dict,
    t: t,
    apply: apply,
    setLanguage: setLanguage,
    init: init,
    getLanguage: getLanguage,
    hasLanguage: hasLanguage,
    langName: langName,
    formatTime: formatTime,
    formatNumber: formatNumber
  };
})(typeof window !== "undefined" ? window : globalThis);
