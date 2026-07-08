export interface Product {
    id: string;
    name: string;
    subName: string;
    price: string;
    description: string;
    folderPath: string;
    themeColor: string;
    gradient: string;
    features: string[];
    stats: { label: string; val: string }[];
    section1: { title: string; subtitle: string };
    section2: { title: string; subtitle: string };
    section3: { title: string; subtitle: string };
    section4: { title: string; subtitle: string };
    detailsSection: { title: string; description: string; imageAlt: string };
    performanceSection: { title: string; description: string };
    buyNowSection: {
        price: string;
        unit: string;
        processingParams: string[];
        deliveryPromise: string;
        returnPolicy: string;
    };
 }
 
 export const products: Product[] = [
    {
        id: "mint",
        name: "Peak Mint",
        subName: "Icy precision.",
        price: "$19.99",
        description: "80mg Caffeine - Sugar Free - Instant Absorption",
        folderPath: "/images/mint",
        themeColor: "#00E5FF", // Neon Cyan matching the packaging triangle
        gradient: "radial-gradient(circle, rgba(0,229,255,0.15) 0%, rgba(5,5,5,1) 100%)",
        features: ["80mg Caffeine per serve", "Zero Sugar", "B-Vitamins"],
        stats: [{ label: "Caffeine", val: "80mg" }, { label: "Pieces/Serve", val: "2" }, { label: "Total Pieces", val: "14" }],
        section1: { title: "Peak Mint.", subtitle: "Icy precision." },
        section2: { title: "Energy that hits differently.", subtitle: "Bypass the digestive system. Get clean energy through sublingual absorption in minutes, not hours." },
        section3: { title: "Zero crash. Zero jitters.", subtitle: "Formulated with precise active ingredients to give you sustained focus without the sugar crash of traditional energy drinks." },
        section4: { title: "Your ultimate pocket advantage.", subtitle: "" },
        detailsSection: {
            title: "The Science of Speed",
            description: "Our Mint energy gum utilizes an advanced cold-compression delivery system. By chewing, the 80mg of pure caffeine and essential B-vitamins are absorbed directly through the tissues in your mouth, delivering a hyper-fast onset of alertness and mental clarity.",
            imageAlt: "Peak Mint Gum Details"
        },
        performanceSection: {
            title: "Engineered for Excellence",
            description: "Whether you are crushing a workout, dominating a late-night coding session, or gearing up for a meeting, PEAK is designed for high performers. No heavy liquids, no waiting—just instant, icy refreshment and raw energy on demand."
        },
        buyNowSection: {
            price: "$19.99",
            unit: "per 3-pack (42 pieces)",
            processingParams: ["Fast Acting", "Sugar Free", "Vegan"],
            deliveryPromise: "Free shipping on orders over $30. Arrives in 2-4 business days.",
            returnPolicy: "Money-back guarantee if you don't feel the peak."
        }
    },
    {
        id: "cinnamon",
        name: "Cinnamon Surge",
        subName: "Fiery focus.",
        price: "$19.99",
        description: "80mg Caffeine - Sugar Free - Intense Kick",
        folderPath: "/images/cinnamon",
        themeColor: "#FF3D00", // Intense Red/Orange
        gradient: "radial-gradient(circle, rgba(255,61,0,0.15) 0%, rgba(5,5,5,1) 100%)",
        features: ["80mg Caffeine per serve", "Zero Sugar", "B-Vitamins"],
        stats: [{ label: "Caffeine", val: "80mg" }, { label: "Pieces/Serve", val: "2" }, { label: "Total Pieces", val: "14" }],
        section1: { title: "Cinnamon Surge.", subtitle: "Fiery focus." },
        section2: { title: "Ignite your drive.", subtitle: "A bold, spicy kick that wakes up your senses immediately." },
        section3: { title: "Maximum intensity.", subtitle: "Dial in your concentration when you need it most with our sustained-release formula." },
        section4: { title: "Heat meets high performance.", subtitle: "" },
        detailsSection: {
            title: "Bold Flavor, Clean Fuel",
            description: "Cinnamon Surge isn't just an energy boost; it's a sensory wake-up call. We source premium natural cinnamon extracts to provide a fiery, long-lasting flavor that masks the bitterness of pure caffeine perfectly.",
            imageAlt: "Peak Cinnamon Gum Details"
        },
        performanceSection: {
            title: "Pre-Workout in your Pocket",
            description: "Ditch the messy powders and warm liquids. Pop two pieces before you hit the gym for an instant rush of adrenaline and sustained vascular performance."
        },
        buyNowSection: {
            price: "$19.99",
            unit: "per 3-pack (42 pieces)",
            processingParams: ["Fast Acting", "Sugar Free", "Vegan"],
            deliveryPromise: "Free shipping on orders over $30. Arrives in 2-4 business days.",
            returnPolicy: "Money-back guarantee if you don't feel the peak."
        }
    }
 ];
