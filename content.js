// All text on the site lives here.
// photo is your picture on the opening scene: a cut-out with a transparent background. Remove the line to hide it. turn makes it swing to the left on scroll; set it to false for a still picture.
// screens are the app screens on the 3D phones that break out of the ice (560 x 1212). frame is "light" or "dark".
// clips are optional short muted videos that play on the 3D phones (480 x 1040), in the same order as screens: center, left, right.
// mediaNote is an optional line under the gallery.
// icon is an optional app icon (square). accent is an optional color for the category line in "See details".
// theme is an optional look for "See details". "mall" is black and white with serif capitals.
// media is the gallery under "See details". It takes images and videos, for example:
//   { type: "image", src: "media/receive-1.jpg", size: [647, 1400], alt: "Label scan screen" }
//   { type: "video", src: "media/coin-hunter.mp4", poster: "media/coin-hunter.webp", size: [1080, 1920], title: "Coin Hunter", text: "One short line.", alt: "Coin found in AR" }
// object is the 3D model inside the ice when a project has no screens: parcel, envelope, camera, gift, bag, gem, coin, sofa or phone.
const CONTENT = {
  intro: "Senior iOS engineer with 7+ years of experience, crafting enterprise-grade mobile experiences with Swift, SwiftUI, computer vision, ARKit and OCR systems",
  photo: { src: "media/me/ameer.webp?v=690050c6", size: [878, 1400], alt: "Ameer Hamza", turn: false },
  status: "Available for opportunities",
  work: [
    {
      name: "My Telenor",
      category: "Telecom",
      icon: "media/telenor/icon.webp?v=4ccd714c",
      accent: "#0b66b5",
      about: "Telenor Pakistan's customer app, and the work to merge Ufone and Telenor into one app.",
      tech: ["Swift","SwiftUI"],
      points: [
        "Worked on the main features that merge Ufone and Telenor, two of Pakistan's main mobile operators, into a single app.",
        "Moved older Telenor and Ufone modules to SwiftUI.",
        "Guided the team through the work."
      ],
      object: "phone",
      frame: "dark",
      screens: ["media/telenor/screen-home.webp?v=c7d41a30", "media/telenor/screen-easyload.webp?v=d4a65391", "media/telenor/screen-offer.webp?v=6588c188", "media/telenor/screen-account.webp?v=2cb27747", "media/telenor/screen-share.webp?v=65e8b1af"],
      mediaNote: "Original App Store images of My Telenor. The 3D phones show the same screens, completed where the store images were cropped.",
      media: [
        {"type": "image", "src": "media/telenor/store-1.webp?v=1621f96f", "size": [645, 1400], "alt": "My Telenor home: balance, remaining data and minutes, quick actions and rewards"},
        {"type": "image", "src": "media/telenor/store-2.webp?v=f83abc02", "size": [645, 1400], "alt": "Super 5 package sharing with family members"},
        {"type": "image", "src": "media/telenor/store-3.webp?v=e86327dd", "size": [645, 1400], "alt": "Make your own package: pick days, data and minutes, then see the price"},
        {"type": "image", "src": "media/telenor/store-4.webp?v=6c002f57", "size": [645, 1400], "alt": "Easyload: recharge a number from inside the app"},
        {"type": "image", "src": "media/telenor/store-5.webp?v=12e5b208", "size": [645, 1400], "alt": "Balance Saver: stops extra charges when a package ends"},
        {"type": "image", "src": "media/telenor/store-6.webp?v=37b058de", "size": [645, 1400], "alt": "Account settings: number, plan, email and auto renewal"}
      ]
    },
    {
      name: "UAE Ministry of Justice (MOJ)",
      category: "Government",
      icon: "media/moj/icon.webp?v=e6d20935",
      accent: "#7d5f1c",
      about: "The ministry's app, with filing, notary and other justice services in one place.",
      tech: [],
      points: [
        "Worked on the bankruptcy module.",
        "Worked on the marriage module."
      ],
      object: "phone",
      frame: "dark",
      screens: ["media/moj/screen-login.webp?v=83288d3f", "media/moj/screen-home.webp?v=eda94579", "media/moj/screen-services.webp?v=d429f9ad", "media/moj/screen-locations.webp?v=3fc79ebb", "media/moj/screen-welcome.webp?v=df568cf2"],
      mediaNote: "Original App Store images. The bankruptcy and marriage modules are not shown in them.",
      media: [
        {"type": "image", "src": "media/moj/store-1.webp?v=623595a8", "size": [645, 1400], "alt": "Welcome to the Ministry of Justice app"},
        {"type": "image", "src": "media/moj/store-2.webp?v=05f6ac99", "size": [645, 1400], "alt": "Sign in with UAE PASS"},
        {"type": "image", "src": "media/moj/store-3.webp?v=7e3ec81b", "size": [645, 1400], "alt": "Home with e-Filing, e-Notary and other services"},
        {"type": "image", "src": "media/moj/store-4.webp?v=2acd9e2a", "size": [645, 1400], "alt": "Digital services with search, personal status and case registration"},
        {"type": "image", "src": "media/moj/store-5.webp?v=a09012e3", "size": [645, 1400], "alt": "Polls inside the app"},
        {"type": "image", "src": "media/moj/store-6.webp?v=2a802c94", "size": [645, 1400], "alt": "Ministry of Justice locations on a map"}
      ]
    },
    {
      name: "PackageX Receive",
      category: "Enterprise Logistics",
      about: "Enterprise logistics platform for mailrooms, package rooms, and pick-up/drop-off sites.",
      tech: ["Swift","SwiftUI","UIKit","Vision","AVFoundation","AWS"],
      points: [
        "End-to-end iOS application powering mailrooms and package rooms globally.",
        "OCR-based package scanning with on-device processing for fast label recognition.",
        "Custom workflows for ingestion, tracking, retrieval, and self-service pickup.",
        "Secure auth via AWS Cognito, Magic Link, OAuth, and SSO.",
        "10K–12K package scans processed daily across 40+ countries."
      ],
      object: "parcel",
      frame: "light",
      screens: ["media/receive/screen-3.webp?v=43e6c1b3", "media/receive/screen-5.webp?v=d464a881", "media/receive/screen-4.webp?v=7a03ba0a", "media/receive/screen-6.webp?v=455500f9"],
      media: [
        {"type": "image", "src": "media/receive/poster-1-2.webp?v=7ad9fd76", "size": [1294, 1400], "alt": "PackageX Receive: bring package room operations forward. The items list on a phone, with label scanning, custom workflows, visual notifications, self-service pickup, internal label printing and multi-hop tracking"},
        {"type": "image", "src": "media/receive/poster-3.webp?v=1264e665", "size": [647, 1400], "alt": "AI-powered OCR scans a shipping label and extracts its data, even handwritten ones"},
        {"type": "image", "src": "media/receive/poster-4.webp?v=57feace9", "size": [647, 1400], "alt": "Item details to review, edit or add custom information"},
        {"type": "image", "src": "media/receive/poster-5.webp?v=634e948f", "size": [647, 1400], "alt": "Inbound items list where recipients scan, hold, forward or destroy items"},
        {"type": "image", "src": "media/receive/poster-6.webp?v=ade3e2db", "size": [647, 1400], "alt": "Signature collected at check out as proof of pickup"}
      ]
    },
    {
      name: "Mailroom by PackageX",
      category: "Enterprise Logistics",
      about: "OCR-based enterprise platform for managing inbound and outbound packages.",
      tech: ["Swift","SwiftUI","UIKit","Vision","AVFoundation"],
      points: [
        "Automated label scanning via Vision and OCR from a single photo capture.",
        "Package-recognition workflows with real-time backend synchronization.",
        "Real-time notifications and proof-of-pickup system."
      ],
      object: "envelope",
      frame: "dark",
      screens: ["media/mailroom/screen-4.webp?v=1405384c", "media/mailroom/screen-3.webp?v=917063e0", "media/mailroom/screen-5.webp?v=c80abbd9"],
      media: [
        {"type": "image", "src": "media/mailroom/poster-1-2.webp?v=977921b5", "size": [1294, 1400], "alt": "Mailroom: your digital mailroom solution, managed without any data entry. The pickup list on a phone"},
        {"type": "image", "src": "media/mailroom/poster-3.webp?v=66c70075", "size": [647, 1400], "alt": "Packages list where recipients remotely scan, forward or destroy mail"},
        {"type": "image", "src": "media/mailroom/poster-4.webp?v=ca1076cd", "size": [647, 1400], "alt": "Camera reading a package label automatically, even handwritten ones"},
        {"type": "image", "src": "media/mailroom/poster-5.webp?v=bd8a252a", "size": [647, 1400], "alt": "Package details with custom information, pickup and notify buttons"}
      ]
    },
    {
      name: "Shipd",
      category: "Package Tracking",
      about: "One app for all your packages, inbound and outbound.",
      tech: [],
      pointsTitle: "What it does",
      points: [
        "Tracks every incoming shipment at a glance, with sent packages in one place.",
        "Follows each shipment visually on a map, from pickup to delivery.",
        "Measures package dimensions with the phone camera.",
        "Manages mail held at a PackageX Mailroom: scan and send, forward, hold or destroy.",
        "Notifies people about packages before they even ship."
      ],
      object: "phone",
      frame: "light",
      screens: ["media/shipd/screen-2.webp?v=46d3cc7b", "media/shipd/screen-4.webp?v=7f283cdd", "media/shipd/screen-5.webp?v=a8bd7ff2", "media/shipd/screen-6.webp?v=b47b3e75", "media/shipd/screen-7.webp?v=f5bae715", "media/shipd/screen-3.webp?v=5bbff114", "media/shipd/screen-1.webp?v=7102a5f8"],
      media: [
        {"type": "image", "src": "media/shipd/poster-1.webp?v=48ecc9d4", "size": [647, 1400], "alt": "Shipd welcome screen: your one app for all packages, inbound and outbound"},
        {"type": "image", "src": "media/shipd/poster-2.webp?v=cbc36341", "size": [647, 1400], "alt": "Track all your incoming shipments at a glance"},
        {"type": "image", "src": "media/shipd/poster-3.webp?v=3396edef", "size": [647, 1400], "alt": "View sent packages in one place"},
        {"type": "image", "src": "media/shipd/poster-4.webp?v=b93c22a3", "size": [647, 1400], "alt": "Visually track each shipment on a map"},
        {"type": "image", "src": "media/shipd/poster-5.webp?v=88138042", "size": [647, 1400], "alt": "Measure package dimensions from your phone with the camera"},
        {"type": "image", "src": "media/shipd/poster-6.webp?v=4a95ce6f", "size": [647, 1400], "alt": "Remotely manage your mail at PackageX Mailroom"},
        {"type": "image", "src": "media/shipd/poster-7.webp?v=392c959a", "size": [647, 1400], "alt": "Get package notifications before they even ship"}
      ]
    },
    {
      name: "PackageX Sight",
      category: "AI & Machine Learning",
      about: "AI-powered analytics system for logistics site monitoring.",
      tech: ["Swift","UIKit","MLKit","Vision","CoreML"],
      points: [
        "Computer vision features for real-time site analytics.",
        "On-device ML inference for intelligent camera workflows."
      ],
      object: "camera",
      frame: "dark",
      screens: ["media/sight/screen-5.webp?v=d9a5d8f5", "media/sight/screen-6.webp?v=681c7253", "media/sight/screen-8.webp?v=6b06dc59", "media/sight/screen-7.webp?v=d2021f84"],
      media: [
        {"type": "image", "src": "media/sight/poster-1.webp?v=faa2d475", "size": [788, 1400], "alt": "Sight: camera powered intelligence, automation and alerts, with live insights on a phone"},
        {"type": "image", "src": "media/sight/poster-2.webp?v=289db3d7", "size": [788, 1400], "alt": "Smarter and faster decision making, real-time alerts and action, increased operational efficiency"},
        {"type": "image", "src": "media/sight/poster-3.webp?v=25f04a49", "size": [788, 1400], "alt": "Industry compliant user privacy and a camera brand agnostic solution, with the alerts list on a phone"},
        {"type": "image", "src": "media/sight/poster-4.webp?v=307b81f8", "size": [788, 1400], "alt": "Empowering office buildings, restaurants, malls, retail, education and more"},
        {"type": "image", "src": "media/sight/poster-5.webp?v=62574b59", "size": [788, 1400], "alt": "Live insights with current occupancy and occupancy per floor"},
        {"type": "image", "src": "media/sight/poster-6.webp?v=b2989d4f", "size": [788, 1400], "alt": "Real-time alerts such as traffic count exceeded, filtered by time"},
        {"type": "image", "src": "media/sight/poster-7.webp?v=45f954ed", "size": [788, 1400], "alt": "Past insights with total visitors, average occupancy and peak hours"},
        {"type": "image", "src": "media/sight/poster-8.webp?v=325c0849", "size": [788, 1400], "alt": "Camera list with a heat map of a dining hall and its alert count"}
      ]
    },
    {
      name: "Salud",
      category: "Fintech & AR",
      about: "Interactive digital gifting platform combining AR experiences with peer-to-peer payments.",
      tech: ["Swift","SwiftUI","Snapchat CameraKit","Stripe","Apto Payments","Apple Wallet"],
      points: [
        "Snapchat CameraKit integration for custom AR filters on gifted media.",
        "Secure peer-to-peer payments with Stripe and Apple Pay.",
        "Recipient flow to claim and convert gifted amounts to digital balance.",
        "Apple Wallet integration: add the Salud virtual card and the gifted balance to Apple Wallet."
      ],
      object: "gift",
      frame: "dark",
      screens: ["media/salud/screen-camera.webp?v=7b44e4b6", "media/salud/screen-amount.webp?v=ed8dbf1e", "media/salud/screen-sent.webp?v=9328d995", "media/salud/screen-received.webp?v=fe110e6c", "media/salud/screen-wallet.webp?v=7dcc3da9", "media/salud/screen-pass.webp?v=8fa7c667", "media/salud/screen-home.webp?v=7898692e"],
      mediaNote: "Screens recreated from the Salud brand and app flow.",
      media: [
        {"type": "image", "src": "media/salud/poster-home.webp?v=5b060ea1", "size": [647, 1400], "alt": "Salud home screen: choose a friend to gift"},
        {"type": "image", "src": "media/salud/poster-camera.webp?v=81623fbc", "size": [647, 1400], "alt": "Filming a birthday video gift with a party hat filter"},
        {"type": "image", "src": "media/salud/poster-amount.webp?v=bc50574a", "size": [647, 1400], "alt": "Adding a $50 amount to the video and paying with Apple Pay"},
        {"type": "image", "src": "media/salud/poster-sent.webp?v=c87a460e", "size": [647, 1400], "alt": "Your gift is on its way, sent to a friend"},
        {"type": "image", "src": "media/salud/poster-received.webp?v=f17cbb00", "size": [647, 1400], "alt": "You have received a gift: a video message with $50, ready to claim"},
        {"type": "image", "src": "media/salud/poster-wallet.webp?v=77f9bac0", "size": [647, 1400], "alt": "Gift balance card with an Add to Apple Wallet button"},
        {"type": "image", "src": "media/salud/poster-pass.webp?v=d83cb18c", "size": [647, 1400], "alt": "Salud virtual card in Apple Wallet with a $50 gifted balance"}
      ]
    },
    {
      name: "Shop & Drop (Dubai Mall)",
      category: "Retail",
      about: "Customer facilitation solution for Emaar's The Dubai Mall.",
      tech: ["Swift","UIKit","REST APIs"],
      points: [
        "Customer and Runner apps delivered in just 4 weeks.",
        "Fully integrated into the Dubai Mall mobile ecosystem."
      ],
      object: "bag",
      frame: "dark",
      theme: "mall",
      screens: ["media/shopdrop/screen-list.webp?v=83de61ef", "media/shopdrop/screen-done.webp?v=33dc3d39", "media/shopdrop/screen-track.webp?v=e4f1524b", "media/shopdrop/screen-runner.webp?v=28caadd8", "media/shopdrop/screen-request.webp?v=b4dd1815", "media/shopdrop/screen-rate.webp?v=73754b26"],
      mediaNote: "Real app screens, taken from screen recordings of the app.",
      media: [
        {"type": "image", "src": "media/shopdrop/poster-request.webp?v=e33dd7e4", "size": [647, 1400], "alt": "Make a request: pick a storage desk, choose the number of bags and add receipts"},
        {"type": "image", "src": "media/shopdrop/poster-list.webp?v=deb9c109", "size": [647, 1400], "alt": "All shopping bags with their status: out for delivery or in storage"},
        {"type": "image", "src": "media/shopdrop/poster-track.webp?v=31cf30f9", "size": [647, 1400], "alt": "Bags out for delivery, with the runner, desk, confirmation code and drop-off shop"},
        {"type": "image", "src": "media/shopdrop/poster-runner.webp?v=3efd1bac", "size": [647, 1400], "alt": "Runner app: customer, pickup desk and delivery location, with a Mark as delivered button"},
        {"type": "image", "src": "media/shopdrop/poster-done.webp?v=886dbd83", "size": [647, 1400], "alt": "Your shopping bags have been delivered, tap to confirm"},
        {"type": "image", "src": "media/shopdrop/poster-rate.webp?v=7f877195", "size": [647, 1400], "alt": "Rating the Shop and Drop experience with five stars"}
      ]
    },
    {
      name: "Tyslin Messenger & Crypto Wallet",
      category: "Crypto & Messaging",
      about: "Cryptocurrency wallet for tokens and coins with messaging.",
      tech: ["Swift","UIKit","Crypto APIs"],
      points: [
        "Integrated cryptocurrency APIs and wallet management systems.",
        "Multi-coin wallet with secure transaction handling."
      ],
      object: "gem",
      frame: "dark",
      screens: ["media/tyslin/screen-market.webp?v=95e10c8a", "media/tyslin/screen-wallet.webp?v=9dce034a", "media/tyslin/screen-detail.webp?v=940da644"],
      mediaNote: "Original App Store images. The 3D phones show the same screens, completed where the store images were cropped.",
      media: [
        {"type": "image", "src": "media/tyslin/store-3.webp?v=b0e62d8e", "size": [788, 1400], "alt": "Market: live prices and 24 hour change for BTC, LTC, QTUM, DASH, ETH, BCH and TYS"},
        {"type": "image", "src": "media/tyslin/store-4.webp?v=f0e4dc31", "size": [788, 1400], "alt": "Market details: BTC/USDT price chart with indicators and volume"},
        {"type": "image", "src": "media/tyslin/store-1.webp?v=a66a54ba", "size": [788, 1400], "alt": "Home: coin list with price trends"},
        {"type": "image", "src": "media/tyslin/store-2.webp?v=4a145a39", "size": [788, 1400], "alt": "Wallet: current balance with deposit and withdraw"}
      ]
    },
    {
      name: "Coin Hunter",
      category: "AR & Crypto",
      about: "AR-based cryptocurrency hunting experience using spatial tracking.",
      tech: ["Swift","ARKit","SceneKit","REST APIs"],
      points: [
        "Immersive AR crypto hunting experience using ARKit.",
        "Spatial tracking for real-world virtual coin placement.",
        "Tap a coin in AR to collect it and add it to the wallet."
      ],
      object: "coin",
      frame: "dark",
      screens: ["media/coinhunter/screen-hunt.webp?v=68ee839d", "media/coinhunter/screen-tap.webp?v=f5e43958", "media/coinhunter/screen-got.webp?v=a7e9c82a", "media/coinhunter/screen-wallet.webp?v=0d556ac1", "media/coinhunter/screen-home.webp?v=20754769"],
      mediaNote: "Screens recreated from the app concept.",
      media: [
        {"type": "image", "src": "media/coinhunter/poster-home.webp?v=2a292f48", "size": [647, 1400], "alt": "Coin Hunter home: coins collected, wallet value and a Start hunting button"},
        {"type": "image", "src": "media/coinhunter/poster-hunt.webp?v=7feda630", "size": [647, 1400], "alt": "AR camera view of a street with crypto coins floating at different distances"},
        {"type": "image", "src": "media/coinhunter/poster-tap.webp?v=b33ad268", "size": [647, 1400], "alt": "Tapping an Ethereum coin in AR to collect it"},
        {"type": "image", "src": "media/coinhunter/poster-got.webp?v=1f21e0b1", "size": [647, 1400], "alt": "Coin collected: 0.0040 ETH added to the wallet"},
        {"type": "image", "src": "media/coinhunter/poster-wallet.webp?v=f322fbb0", "size": [647, 1400], "alt": "Wallet listing the Ethereum, Bitcoin, Litecoin, Dash, Bitcoin Cash and Qtum coins found"}
      ]
    },
    {
      name: "AR based POCs",
      category: "Enterprise AR",
      about: "Enterprise AR solutions for Home Depot, Staples, IKEA-style furniture, Hanna Andersson & more.",
      tech: ["Swift","ARKit","SceneKit","RealityKit","MLKit"],
      points: [
        "Home Depot: AR flooring and curtain preview in real environments.",
        "Staples: AR measurement POC for accurate room dimensions.",
        "Hanna Andersson: Real-time AR try-on experience for apparel.",
        "Furniture AR: IKEA-style product placement using ARKit.",
        "Retail Scanner: Image recognition + AR overlay for product details."
      ],
      object: "sofa",
      frame: "dark",
      screens: ["media/ar/loop-place.webp?v=d4d46aef", "media/ar/loop-homedepot.webp?v=dad9c567", "media/ar/loop-box.webp?v=c74ee3ec"],
      clips: ["media/ar/loop-place.mp4?v=ce50213d", "media/ar/loop-homedepot.mp4?v=9a2cfa53", "media/ar/loop-box.mp4?v=b885700f"],
      media: [
        {"type": "video", "src": "media/ar/chair.mp4?v=61ac202d", "poster": "media/ar/chair.webp?v=32a3f562", "size": [640, 1386], "title": "Furniture AR", "text": "Place a chair, turn it, change its color.", "alt": "A virtual office chair placed on a real office floor in AR, turned around and shown in red, gray and blue"},
        {"type": "video", "src": "media/ar/homedepot.mp4?v=ddfc5032", "poster": "media/ar/homedepot.webp?v=f1681872", "size": [640, 1386], "title": "Home Depot", "text": "Measure a window, then see curtains on it.", "alt": "The Home Depot AR app measures a window, shows its area in square inches and hangs a blue curtain on it"},
        {"type": "video", "src": "media/ar/box.mp4?v=39b3b882", "poster": "media/ar/box.webp?v=433125c6", "size": [640, 1386], "title": "Box Measurement", "text": "Scan a box as a point cloud, then see its size and 3D outline.", "alt": "Red AR points cover a box while the phone moves around it, then its height, length and width appear with an orange 3D outline"},
        {"type": "video", "src": "media/ar/scanner.mp4?v=2c785372", "poster": "media/ar/scanner.webp?v=c96f61e8", "size": [1280, 960], "title": "Retail Scanner", "text": "Point at a shoe to see its price, colors and sizes.", "alt": "An iPad recognizes a shoe on a wall screen and opens AR panels with its price, details, colors and sizes"}
      ]
    }
  ],
  stats: [
    { value: "97%", label: "OCR accuracy on package labels, read in real time" },
    { value: "15K+", label: "package scans every day" },
    { value: "40+", label: "countries served" },
    { value: "~0.1%", label: "crash rate across production apps, with 20K+ downloads" }
  ],
  jobs: [
    {
      period: "2026 – Present",
      company: "Systems Limited",
      role: "Senior iOS Engineer",
      points: [
        "Joined as Senior iOS Engineer, contributing to enterprise-grade mobile solutions.",
        "My Telenor: worked on the main features that merge Ufone and Telenor, two of Pakistan's main mobile operators, into a single app.",
        "Moved older Telenor and Ufone modules to SwiftUI, and guided the team.",
        "UAE Ministry of Justice: worked on the bankruptcy and marriage modules of the MOJ app."
      ]
    },
    {
      period: "2022 – 2025",
      company: "PackageX Inc",
      role: "Senior Software Developer · Remote",
      points: [
        "Architected scalable iOS apps using Swift, UIKit, and MVVM for logistics automation in 40+ countries.",
        "Built real-time OCR pipeline using Vision and CoreML achieving up to 97% label recognition accuracy.",
        "Designed camera workflows supporting 10K–15K+ package scans daily.",
        "Optimized frame processing for improved low-light scanning reliability.",
        "Maintained ~0.1% crash rate across production applications.",
        "Applications reached 20K+ downloads."
      ]
    },
    {
      period: "2020 – 2022",
      company: "VisionX Technologies",
      role: "iOS / AR Developer",
      points: [
        "Developed AR-enabled iOS applications using ARKit, SceneKit, and RealityKit.",
        "Implemented real-time computer vision and object detection systems.",
        "Optimized AR rendering pipelines reducing scene latency by ~30%.",
        "Built white-label mobile framework for 8+ enterprise clients including Staples and McDonald's."
      ]
    },
    {
      period: "2019",
      company: "Reactive Space Pvt Ltd",
      role: "Junior iOS Developer",
      points: [
        "Developed and maintained native iOS applications using UIKit and Swift.",
        "Built reusable UI components and core features.",
        "Contributed to AR-based mobile applications and improved performance stability."
      ]
    }
  ],
  skills: [
    { group: "Core iOS", items: ["Swift", "SwiftUI", "UIKit", "iOS", "Xcode", "AVFoundation", "Swift Charts", "User Notifications"] },
    { group: "Concurrency & Performance", items: ["async/await", "Actors", "Multithreading", "Memory Management", "Performance Tuning"] },
    { group: "AR & Computer Vision", items: ["ARKit", "RealityKit", "SceneKit", "Vision", "CoreML", "MLKit", "OCR", "Object Detection", "Point Clouds", "Image Processing", "Natural Language"] },
    { group: "React Native & JavaScript", items: ["React Native", "JavaScript", "React", "Cross-Platform Apps"] },
    { group: "Architecture & Patterns", items: ["MVVM", "Clean Architecture", "Coordinator", "Factory", "SDK Design", "White-Label Frameworks"] },
    { group: "Data & Networking", items: ["SwiftData", "REST APIs", "URLSession", "JSON", "Codable", "Alamofire"] },
    { group: "Cloud, Auth & Payments", items: ["Firebase", "AWS Amplify", "AWS Cognito", "SSO", "OAuth", "Magic Link", "Stripe", "Apple Pay", "Apple Wallet", "CameraKit"] },
    { group: "Testing & Delivery", items: ["XCTest", "Unit Testing", "Git", "Swift Package Manager", "CocoaPods", "App Store Submission", "Team Guidance", "UI/UX", "VSCode"] }
  ],
  contact: {
    email: "rjayhamza@gmail.com",
    phone: "+92 310 538 1076",
    linkedin: "https://www.linkedin.com/in/imhamzah",
    github: "https://github.com/imhamzah"
  }
};
