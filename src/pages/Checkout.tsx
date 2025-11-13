import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Scan, Trash2, Plus, Minus, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import PaymentDialog from "@/components/PaymentDialog";
import CountUp from "react-countup";
import { useNavigate } from "react-router-dom";

interface Product {
  barcode: string;
  name: string;
  price: number;
}

interface CartItem extends Product {
  quantity: number;
}

const PRODUCTS: Product[] = [
  // Dairy Products
  { barcode: "1", name: "Amul Milk (1L)", price: 62 },
  { barcode: "2", name: "Amul Taaza (500ml)", price: 28 },
  { barcode: "3", name: "Mother Dairy Milk (1L)", price: 60 },
  { barcode: "4", name: "Nestle Milk Maid", price: 140 },
  { barcode: "5", name: "Amul Butter (100g)", price: 58 },
  { barcode: "6", name: "Amul Cheese Slices (200g)", price: 130 },
  { barcode: "7", name: "Mother Dairy Curd (400g)", price: 35 },
  { barcode: "8", name: "Amul Lassi (200ml)", price: 20 },
  { barcode: "9", name: "Nestle Dahi (400g)", price: 38 },
  { barcode: "10", name: "Amul Paneer (200g)", price: 90 },
  
  // Bread & Bakery
  { barcode: "11", name: "Britannia Bread", price: 40 },
  { barcode: "12", name: "Modern Bread", price: 38 },
  { barcode: "13", name: "Harvest Gold Bread", price: 42 },
  { barcode: "14", name: "Britannia Brown Bread", price: 50 },
  { barcode: "15", name: "Britannia Milk Bread", price: 45 },
  { barcode: "16", name: "Britannia Pav", price: 25 },
  { barcode: "17", name: "Britannia Bun", price: 30 },
  { barcode: "18", name: "Britannia Marie", price: 20 },
  { barcode: "19", name: "English Oven Bread", price: 48 },
  { barcode: "20", name: "Harvest Gold Brown Bread", price: 52 },
  
  // Biscuits & Cookies
  { barcode: "21", name: "Parle-G Biscuits", price: 20 },
  { barcode: "22", name: "Parle Monaco", price: 22 },
  { barcode: "23", name: "Britannia Good Day", price: 35 },
  { barcode: "24", name: "Britannia Bourbon", price: 30 },
  { barcode: "25", name: "Sunfeast Dark Fantasy", price: 50 },
  { barcode: "26", name: "Sunfeast Marie Light", price: 25 },
  { barcode: "27", name: "Oreo Biscuits", price: 40 },
  { barcode: "28", name: "Hide & Seek", price: 38 },
  { barcode: "29", name: "Britannia NutriChoice", price: 45 },
  { barcode: "30", name: "Unibic Cookies", price: 55 },
  
  // Noodles & Instant Food
  { barcode: "31", name: "Maggi Noodles", price: 12 },
  { barcode: "32", name: "Yippee Noodles", price: 10 },
  { barcode: "33", name: "Top Ramen", price: 14 },
  { barcode: "34", name: "Sunfeast Yippee Pasta", price: 15 },
  { barcode: "35", name: "Knorr Soup", price: 20 },
  { barcode: "36", name: "Maggi Cuppa Mania", price: 25 },
  { barcode: "37", name: "Ching's Instant Noodles", price: 16 },
  { barcode: "38", name: "Wai Wai Noodles", price: 11 },
  { barcode: "39", name: "Indomie Noodles", price: 18 },
  { barcode: "40", name: "Nissin Cup Noodles", price: 45 },
  
  // Tea & Coffee
  { barcode: "41", name: "Tata Tea (250g)", price: 145 },
  { barcode: "42", name: "Red Label Tea (250g)", price: 140 },
  { barcode: "43", name: "Society Tea (250g)", price: 130 },
  { barcode: "44", name: "Lipton Green Tea", price: 180 },
  { barcode: "45", name: "Taj Mahal Tea (250g)", price: 155 },
  { barcode: "46", name: "Nescafe Classic Coffee", price: 120 },
  { barcode: "47", name: "Bru Instant Coffee", price: 110 },
  { barcode: "48", name: "Tata Coffee", price: 95 },
  { barcode: "49", name: "Red Label Natural Care", price: 160 },
  { barcode: "50", name: "Tetley Green Tea", price: 175 },
  
  // Beverages
  { barcode: "51", name: "Coca Cola (750ml)", price: 40 },
  { barcode: "52", name: "Pepsi (750ml)", price: 40 },
  { barcode: "53", name: "Sprite (750ml)", price: 40 },
  { barcode: "54", name: "Fanta (750ml)", price: 40 },
  { barcode: "55", name: "Thumbs Up (750ml)", price: 40 },
  { barcode: "56", name: "Mountain Dew (750ml)", price: 40 },
  { barcode: "57", name: "Real Juice (1L)", price: 110 },
  { barcode: "58", name: "Tropicana Juice (1L)", price: 130 },
  { barcode: "59", name: "Maaza (1L)", price: 90 },
  { barcode: "60", name: "Frooti (1L)", price: 85 },
  
  // Cooking Oil
  { barcode: "61", name: "Fortune Sunflower Oil (1L)", price: 180 },
  { barcode: "62", name: "Dhara Mustard Oil (1L)", price: 195 },
  { barcode: "63", name: "Sundrop Oil (1L)", price: 175 },
  { barcode: "64", name: "Saffola Gold (1L)", price: 250 },
  { barcode: "65", name: "Gemini Oil (1L)", price: 170 },
  { barcode: "66", name: "Fortune Rice Bran Oil (1L)", price: 220 },
  { barcode: "67", name: "Postman Coconut Oil (500ml)", price: 160 },
  { barcode: "68", name: "Parachute Coconut Oil (500ml)", price: 165 },
  { barcode: "69", name: "Borges Olive Oil (500ml)", price: 450 },
  { barcode: "70", name: "Del Monte Olive Oil (250ml)", price: 280 },
  
  // Rice & Pulses
  { barcode: "71", name: "India Gate Basmati Rice (1kg)", price: 180 },
  { barcode: "72", name: "Daawat Basmati Rice (1kg)", price: 195 },
  { barcode: "73", name: "Fortune Basmati Rice (1kg)", price: 175 },
  { barcode: "74", name: "Kohinoor Basmati Rice (1kg)", price: 185 },
  { barcode: "75", name: "Toor Dal (1kg)", price: 140 },
  { barcode: "76", name: "Moong Dal (1kg)", price: 130 },
  { barcode: "77", name: "Chana Dal (1kg)", price: 120 },
  { barcode: "78", name: "Masoor Dal (1kg)", price: 125 },
  { barcode: "79", name: "Urad Dal (1kg)", price: 135 },
  { barcode: "80", name: "Rajma (1kg)", price: 150 },
  
  // Atta & Flour
  { barcode: "81", name: "Aashirvaad Atta (5kg)", price: 260 },
  { barcode: "82", name: "Pillsbury Atta (5kg)", price: 255 },
  { barcode: "83", name: "Shakti Bhog Atta (5kg)", price: 245 },
  { barcode: "84", name: "Annapurna Atta (5kg)", price: 240 },
  { barcode: "85", name: "Maida (1kg)", price: 45 },
  { barcode: "86", name: "Besan (1kg)", price: 85 },
  { barcode: "87", name: "Rava/Sooji (1kg)", price: 55 },
  { barcode: "88", name: "Rice Flour (1kg)", price: 60 },
  { barcode: "89", name: "Corn Flour (500g)", price: 50 },
  { barcode: "90", name: "Ragi Flour (500g)", price: 65 },
  
  // Sugar & Salt
  { barcode: "91", name: "Tata Salt (1kg)", price: 22 },
  { barcode: "92", name: "Annapurna Salt (1kg)", price: 20 },
  { barcode: "93", name: "Tata Rock Salt (1kg)", price: 35 },
  { barcode: "94", name: "White Sugar (1kg)", price: 50 },
  { barcode: "95", name: "Brown Sugar (500g)", price: 60 },
  { barcode: "96", name: "Jaggery Powder (500g)", price: 55 },
  { barcode: "97", name: "Jaggery Cubes (500g)", price: 50 },
  { barcode: "98", name: "Rock Salt (500g)", price: 40 },
  { barcode: "99", name: "Black Salt (200g)", price: 25 },
  { barcode: "100", name: "Pink Salt (200g)", price: 45 },
  
  // Spices
  { barcode: "101", name: "MDH Turmeric Powder (100g)", price: 65 },
  { barcode: "102", name: "MDH Red Chilli Powder (100g)", price: 70 },
  { barcode: "103", name: "MDH Garam Masala (50g)", price: 55 },
  { barcode: "104", name: "Everest Turmeric (100g)", price: 60 },
  { barcode: "105", name: "Everest Red Chilli (100g)", price: 65 },
  { barcode: "106", name: "Catch Jeera Powder (100g)", price: 50 },
  { barcode: "107", name: "Catch Coriander Powder (100g)", price: 45 },
  { barcode: "108", name: "MDH Kitchen King Masala (100g)", price: 75 },
  { barcode: "109", name: "MDH Chana Masala (100g)", price: 65 },
  { barcode: "110", name: "Everest Sabji Masala (50g)", price: 45 },
  
  // Sauces & Condiments
  { barcode: "111", name: "Maggi Tomato Ketchup (500g)", price: 85 },
  { barcode: "112", name: "Kissan Tomato Ketchup (500g)", price: 90 },
  { barcode: "113", name: "Del Monte Tomato Ketchup (500g)", price: 95 },
  { barcode: "114", name: "Chings Schezwan Chutney (250g)", price: 80 },
  { barcode: "115", name: "Veeba Mayonnaise (250g)", price: 110 },
  { barcode: "116", name: "Kissan Jam (200g)", price: 85 },
  { barcode: "117", name: "Maggi Hot & Sweet Sauce (200g)", price: 65 },
  { barcode: "118", name: "Kissan Squash (750ml)", price: 145 },
  { barcode: "119", name: "Funfoods Peanut Butter (340g)", price: 190 },
  { barcode: "120", name: "Nutella (350g)", price: 420 },
  
  // Breakfast Cereals
  { barcode: "121", name: "Kellogg's Corn Flakes (475g)", price: 185 },
  { barcode: "122", name: "Kellogg's Chocos (375g)", price: 195 },
  { barcode: "123", name: "Quaker Oats (1kg)", price: 210 },
  { barcode: "124", name: "Saffola Oats (1kg)", price: 220 },
  { barcode: "125", name: "Bagrry's Muesli (500g)", price: 280 },
  { barcode: "126", name: "Kellogg's Muesli (500g)", price: 290 },
  { barcode: "127", name: "Kellogg's All Bran (500g)", price: 260 },
  { barcode: "128", name: "Nestle Nesplus (400g)", price: 175 },
  { barcode: "129", name: "Horlicks Oats (400g)", price: 165 },
  { barcode: "130", name: "Yogabar Muesli (400g)", price: 245 },
  
  // Health Drinks
  { barcode: "131", name: "Horlicks (500g)", price: 295 },
  { barcode: "132", name: "Boost (500g)", price: 280 },
  { barcode: "133", name: "Complan (500g)", price: 310 },
  { barcode: "134", name: "Bournvita (500g)", price: 275 },
  { barcode: "135", name: "Protinex (400g)", price: 550 },
  { barcode: "136", name: "Pediasure (400g)", price: 695 },
  { barcode: "137", name: "Ensure (400g)", price: 720 },
  { barcode: "138", name: "Milo (400g)", price: 260 },
  { barcode: "139", name: "Junior Horlicks (500g)", price: 315 },
  { barcode: "140", name: "Women's Horlicks (400g)", price: 340 },
  
  // Snacks & Namkeen
  { barcode: "141", name: "Lays Classic (50g)", price: 20 },
  { barcode: "142", name: "Kurkure (50g)", price: 20 },
  { barcode: "143", name: "Bingo Mad Angles (50g)", price: 20 },
  { barcode: "144", name: "Haldiram Bhujia (200g)", price: 60 },
  { barcode: "145", name: "Haldiram Mixture (200g)", price: 65 },
  { barcode: "146", name: "Bikaji Bhujia (200g)", price: 55 },
  { barcode: "147", name: "Uncle Chips (50g)", price: 20 },
  { barcode: "148", name: "Pringles (110g)", price: 110 },
  { barcode: "149", name: "Doritos (50g)", price: 25 },
  { barcode: "150", name: "Cheetos (50g)", price: 20 },
  
  // Chocolates & Sweets
  { barcode: "151", name: "Cadbury Dairy Milk", price: 50 },
  { barcode: "152", name: "KitKat", price: 40 },
  { barcode: "153", name: "5 Star", price: 30 },
  { barcode: "154", name: "Snickers", price: 40 },
  { barcode: "155", name: "Munch", price: 20 },
  { barcode: "156", name: "Perk", price: 25 },
  { barcode: "157", name: "Amul Dark Chocolate (150g)", price: 120 },
  { barcode: "158", name: "Bournville (80g)", price: 180 },
  { barcode: "159", name: "Ferrero Rocher (16pc)", price: 450 },
  { barcode: "160", name: "Toblerone (100g)", price: 275 },
  
  // Frozen Foods
  { barcode: "161", name: "McCain French Fries (420g)", price: 145 },
  { barcode: "162", name: "Sumeru Momos (400g)", price: 155 },
  { barcode: "163", name: "Vezlay Soya Nuggets (200g)", price: 85 },
  { barcode: "164", name: "Godrej Yummiez Samosa (400g)", price: 165 },
  { barcode: "165", name: "McCain Smiles (420g)", price: 155 },
  { barcode: "166", name: "Prasuma Prawns (300g)", price: 385 },
  { barcode: "167", name: "Gadre Crab Stick (250g)", price: 175 },
  { barcode: "168", name: "Sumeru Corn Dog (300g)", price: 185 },
  { barcode: "169", name: "ITC Master Chef Pizza Base", price: 95 },
  { barcode: "170", name: "Godrej Chicken Nuggets (400g)", price: 225 },
  
  // Personal Care - Soaps
  { barcode: "171", name: "Lux Soap (125g)", price: 45 },
  { barcode: "172", name: "Dove Soap (125g)", price: 85 },
  { barcode: "173", name: "Pears Soap (125g)", price: 55 },
  { barcode: "174", name: "Lifebuoy Soap (125g)", price: 40 },
  { barcode: "175", name: "Santoor Soap (125g)", price: 42 },
  { barcode: "176", name: "Dettol Soap (125g)", price: 50 },
  { barcode: "177", name: "Cinthol Soap (125g)", price: 45 },
  { barcode: "178", name: "Medimix Soap (125g)", price: 48 },
  { barcode: "179", name: "Hamam Soap (125g)", price: 38 },
  { barcode: "180", name: "Nivea Soap (125g)", price: 80 },
  
  // Personal Care - Shampoo
  { barcode: "181", name: "Pantene Shampoo (340ml)", price: 265 },
  { barcode: "182", name: "Head & Shoulders (340ml)", price: 285 },
  { barcode: "183", name: "Clinic Plus (340ml)", price: 145 },
  { barcode: "184", name: "Sunsilk Shampoo (340ml)", price: 185 },
  { barcode: "185", name: "Dove Shampoo (340ml)", price: 295 },
  { barcode: "186", name: "L'Oreal Shampoo (340ml)", price: 485 },
  { barcode: "187", name: "Tresemme Shampoo (580ml)", price: 595 },
  { barcode: "188", name: "Garnier Shampoo (340ml)", price: 245 },
  { barcode: "189", name: "Indulekha Shampoo (200ml)", price: 395 },
  { barcode: "190", name: "Himalaya Shampoo (400ml)", price: 225 },
  
  // Personal Care - Toothpaste
  { barcode: "191", name: "Colgate (200g)", price: 115 },
  { barcode: "192", name: "Pepsodent (200g)", price: 105 },
  { barcode: "193", name: "Close Up (150g)", price: 85 },
  { barcode: "194", name: "Sensodyne (100g)", price: 185 },
  { barcode: "195", name: "Oral-B (150g)", price: 165 },
  { barcode: "196", name: "Dabur Red (200g)", price: 95 },
  { barcode: "197", name: "Patanjali Dant Kanti (200g)", price: 75 },
  { barcode: "198", name: "Vicco Vajradanti (200g)", price: 85 },
  { barcode: "199", name: "Meswak (200g)", price: 90 },
  { barcode: "200", name: "Himalaya Toothpaste (150g)", price: 95 },
  
  // Personal Care - Toothbrush
  { barcode: "201", name: "Colgate Toothbrush", price: 35 },
  { barcode: "202", name: "Oral-B Toothbrush", price: 55 },
  { barcode: "203", name: "Pepsodent Toothbrush", price: 30 },
  { barcode: "204", name: "Sensodyne Toothbrush", price: 75 },
  { barcode: "205", name: "Colgate 360 Toothbrush", price: 95 },
  { barcode: "206", name: "Oral-B Electric Brush Head", price: 385 },
  { barcode: "207", name: "Colgate Slim Soft", price: 45 },
  { barcode: "208", name: "Oral-B Pro-Health", price: 65 },
  { barcode: "209", name: "Colgate Kids Toothbrush", price: 40 },
  { barcode: "210", name: "Colgate Charcoal Brush", price: 85 },
  
  // Household - Detergents
  { barcode: "211", name: "Surf Excel (1kg)", price: 195 },
  { barcode: "212", name: "Ariel (1kg)", price: 210 },
  { barcode: "213", name: "Tide (1kg)", price: 185 },
  { barcode: "214", name: "Rin (1kg)", price: 165 },
  { barcode: "215", name: "Wheel (1kg)", price: 155 },
  { barcode: "216", name: "Ghadi Detergent (1kg)", price: 135 },
  { barcode: "217", name: "Henko (1kg)", price: 145 },
  { barcode: "218", name: "Surf Excel Easy Wash (2kg)", price: 355 },
  { barcode: "219", name: "Vanish Stain Remover (400g)", price: 285 },
  { barcode: "220", name: "Comfort Fabric Softener (800ml)", price: 195 },
  
  // Household - Dishwash
  { barcode: "221", name: "Vim Bar (300g)", price: 35 },
  { barcode: "222", name: "Pril Liquid (500ml)", price: 115 },
  { barcode: "223", name: "Vim Liquid (500ml)", price: 105 },
  { barcode: "224", name: "Exo Bar (250g)", price: 30 },
  { barcode: "225", name: "Scotch Brite Scrub Pad", price: 25 },
  { barcode: "226", name: "Godrej Protekt Handwash (900ml)", price: 145 },
  { barcode: "227", name: "Dettol Handwash (900ml)", price: 165 },
  { barcode: "228", name: "Lifebuoy Handwash (900ml)", price: 135 },
  { barcode: "229", name: "Surf Excel Dishwash Bar", price: 32 },
  { barcode: "230", name: "Finish Dishwash Tablets", price: 395 },
  
  // Household - Floor Cleaners
  { barcode: "231", name: "Lizol (975ml)", price: 185 },
  { barcode: "232", name: "Harpic Toilet Cleaner (1L)", price: 165 },
  { barcode: "233", name: "Domex (1L)", price: 155 },
  { barcode: "234", name: "Colin Glass Cleaner (500ml)", price: 145 },
  { barcode: "235", name: "Mr. Muscle (500ml)", price: 225 },
  { barcode: "236", name: "Vim Bathroom Cleaner (500ml)", price: 125 },
  { barcode: "237", name: "Odonil Room Freshener (300ml)", price: 165 },
  { barcode: "238", name: "Mortein Mosquito Spray (600ml)", price: 275 },
  { barcode: "239", name: "Hit Spray (600ml)", price: 245 },
  { barcode: "240", name: "Good Knight Refill", price: 85 },
  
  // Packaged Foods
  { barcode: "241", name: "Haldiram Bhel (150g)", price: 40 },
  { barcode: "242", name: "Ready to Eat Poha (250g)", price: 75 },
  { barcode: "243", name: "MTR Ready to Eat Dal Makhani", price: 95 },
  { barcode: "244", name: "Gits Mix Idli (200g)", price: 65 },
  { barcode: "245", name: "Gits Gulab Jamun Mix (100g)", price: 55 },
  { barcode: "246", name: "MTR Rasam Powder (100g)", price: 60 },
  { barcode: "247", name: "Aashirvaad Khichdi Mix (200g)", price: 80 },
  { barcode: "248", name: "Tasty Bite Biryani (285g)", price: 125 },
  { barcode: "249", name: "Knorr Rice Side (250g)", price: 140 },
  { barcode: "250", name: "Saffola Masala Oats (40g)", price: 22 },
  
  // Dry Fruits & Nuts
  { barcode: "251", name: "Almonds (200g)", price: 240 },
  { barcode: "252", name: "Cashews (200g)", price: 260 },
  { barcode: "253", name: "Raisins (250g)", price: 140 },
  { barcode: "254", name: "Walnuts (200g)", price: 380 },
  { barcode: "255", name: "Pistachios (200g)", price: 420 },
  { barcode: "256", name: "Dried Dates (250g)", price: 180 },
  { barcode: "257", name: "Figs (200g)", price: 320 },
  { barcode: "258", name: "Apricots (200g)", price: 285 },
  { barcode: "259", name: "Mixed Dry Fruits (250g)", price: 295 },
  { barcode: "260", name: "Roasted Peanuts (200g)", price: 65 },
  
  // Pickles & Papad
  { barcode: "261", name: "Mother's Recipe Pickle (300g)", price: 95 },
  { barcode: "262", name: "Priya Mango Pickle (300g)", price: 85 },
  { barcode: "263", name: "Achar Pickle (200g)", price: 70 },
  { barcode: "264", name: "Lijjat Papad (200g)", price: 55 },
  { barcode: "265", name: "Fryums (100g)", price: 35 },
  { barcode: "266", name: "Bikaji Papad (200g)", price: 60 },
  { barcode: "267", name: "Patanjali Pickle (500g)", price: 115 },
  { barcode: "268", name: "Haldiram Papad (200g)", price: 58 },
  { barcode: "269", name: "Tasty Nibbles Pickle (400g)", price: 145 },
  { barcode: "270", name: "Tops Tomato Pickle (300g)", price: 90 },
  
  // Baby Care
  { barcode: "271", name: "Pampers Pants (40pcs)", price: 795 },
  { barcode: "272", name: "Mamy Poko Pants (42pcs)", price: 745 },
  { barcode: "273", name: "Huggies Diapers (40pcs)", price: 785 },
  { barcode: "274", name: "Johnson's Baby Soap (125g)", price: 55 },
  { barcode: "275", name: "Johnson's Baby Oil (200ml)", price: 195 },
  { barcode: "276", name: "Johnson's Baby Powder (200g)", price: 165 },
  { barcode: "277", name: "Himalaya Baby Lotion (200ml)", price: 145 },
  { barcode: "278", name: "Sebamed Baby Wash (200ml)", price: 385 },
  { barcode: "279", name: "Chicco Baby Shampoo (200ml)", price: 225 },
  { barcode: "280", name: "Mee Mee Baby Wipes (80pc)", price: 145 },
  
  // Paper Products
  { barcode: "281", name: "Origami Tissue Paper (100pc)", price: 45 },
  { barcode: "282", name: "Kissan Kitchen Towel (2 rolls)", price: 95 },
  { barcode: "283", name: "Fresh Tissue Paper (200pc)", price: 65 },
  { barcode: "284", name: "Bella Napkins (10pc)", price: 85 },
  { barcode: "285", name: "Whisper Sanitary Pads (20pc)", price: 195 },
  { barcode: "286", name: "Stayfree Pads (20pc)", price: 185 },
  { barcode: "287", name: "Sofy Pads (20pc)", price: 175 },
  { barcode: "288", name: "Carefree Panty Liners (20pc)", price: 125 },
  { barcode: "289", name: "Toilet Paper Roll (4pc)", price: 125 },
  { barcode: "290", name: "Kitchen Foil Roll", price: 135 },
  
  // Dental Care
  { barcode: "291", name: "Listerine Mouthwash (250ml)", price: 165 },
  { barcode: "292", name: "Colgate Mouthwash (250ml)", price: 145 },
  { barcode: "293", name: "Oral-B Dental Floss", price: 185 },
  { barcode: "294", name: "Sensodyne Mouthwash (250ml)", price: 225 },
  { barcode: "295", name: "Colgate Max Fresh Gel (150g)", price: 135 },
  { barcode: "296", name: "Pepsodent Gum Care (150g)", price: 125 },
  { barcode: "297", name: "Colgate Kids Toothpaste (80g)", price: 75 },
  { barcode: "298", name: "Dabur Babool (200g)", price: 85 },
  { barcode: "299", name: "Oral-B Tooth Serum", price: 195 },
  { barcode: "300", name: "Colgate Zigzag Charcoal Brush", price: 95 },
  
  // Hair Care
  { barcode: "301", name: "Parachute Coconut Oil (500ml)", price: 165 },
  { barcode: "302", name: "Dabur Amla Hair Oil (450ml)", price: 185 },
  { barcode: "303", name: "Himalaya Hair Oil (200ml)", price: 145 },
  { barcode: "304", name: "Indulekha Hair Oil (100ml)", price: 485 },
  { barcode: "305", name: "Set Wet Hair Gel (250ml)", price: 195 },
  { barcode: "306", name: "Livon Hair Serum (100ml)", price: 245 },
  { barcode: "307", name: "Pantene Conditioner (340ml)", price: 275 },
  { barcode: "308", name: "Dove Conditioner (340ml)", price: 305 },
  { barcode: "309", name: "Streax Hair Color", price: 135 },
  { barcode: "310", name: "Godrej Hair Dye", price: 95 },
  
  // Skin Care
  { barcode: "311", name: "Fair & Lovely Cream (50g)", price: 145 },
  { barcode: "312", name: "Ponds Cream (100ml)", price: 185 },
  { barcode: "313", name: "Nivea Moisturizer (200ml)", price: 295 },
  { barcode: "314", name: "Himalaya Face Wash (150ml)", price: 165 },
  { barcode: "315", name: "Garnier Face Wash (100g)", price: 135 },
  { barcode: "316", name: "Lakme Sun Expert (50ml)", price: 325 },
  { barcode: "317", name: "Lotus Sunscreen (100ml)", price: 385 },
  { barcode: "318", name: "Plum Face Mask", price: 495 },
  { barcode: "319", name: "The Face Shop Sheet Mask", price: 145 },
  { barcode: "320", name: "Mamaearth Vitamin C Serum", price: 595 },
  
  // Men's Grooming
  { barcode: "321", name: "Gillette Mach3 Razor", price: 285 },
  { barcode: "322", name: "Gillette Foam (196g)", price: 185 },
  { barcode: "323", name: "Old Spice Deo (150ml)", price: 265 },
  { barcode: "324", name: "Park Avenue Deo (150ml)", price: 245 },
  { barcode: "325", name: "Axe Deo (150ml)", price: 275 },
  { barcode: "326", name: "Nivea Men Face Wash (100g)", price: 165 },
  { barcode: "327", name: "Wild Stone Perfume (50ml)", price: 325 },
  { barcode: "328", name: "Set Wet Perfume (50ml)", price: 195 },
  { barcode: "329", name: "Beardo Beard Oil (30ml)", price: 385 },
  { barcode: "330", name: "Gatsby Hair Wax (75g)", price: 245 },
  
  // Women's Care
  { barcode: "331", name: "Whisper Ultra (15pc)", price: 165 },
  { barcode: "332", name: "Veet Hair Removal Cream (50g)", price: 165 },
  { barcode: "333", name: "Lakme Lipstick", price: 385 },
  { barcode: "334", name: "Lakme Kajal", price: 195 },
  { barcode: "335", name: "Maybelline Mascara", price: 495 },
  { barcode: "336", name: "Colorbar Nail Polish", price: 185 },
  { barcode: "337", name: "Ponds BB Cream (50g)", price: 275 },
  { barcode: "338", name: "Lakmé Compact (9g)", price: 285 },
  { barcode: "339", name: "Biotique Face Pack (75g)", price: 165 },
  { barcode: "340", name: "Himalaya Face Scrub (150ml)", price: 185 },
  
  // Kitchen Essentials
  { barcode: "341", name: "Aluminum Foil (18m)", price: 135 },
  { barcode: "342", name: "Cling Film (30m)", price: 95 },
  { barcode: "343", name: "Ziplock Bags (25pc)", price: 85 },
  { barcode: "344", name: "Garbage Bags (30pc)", price: 125 },
  { barcode: "345", name: "Paper Plates (50pc)", price: 95 },
  { barcode: "346", name: "Disposable Glasses (50pc)", price: 65 },
  { barcode: "347", name: "Wooden Toothpicks (200pc)", price: 35 },
  { barcode: "348", name: "Straws (100pc)", price: 45 },
  { barcode: "349", name: "Matchbox (10pcs)", price: 25 },
  { barcode: "350", name: "Candles (12pc)", price: 65 },
  
  // Pet Care
  { barcode: "351", name: "Pedigree Dog Food (3kg)", price: 785 },
  { barcode: "352", name: "Whiskas Cat Food (1.2kg)", price: 485 },
  { barcode: "353", name: "Drools Dog Food (3kg)", price: 695 },
  { barcode: "354", name: "Me-O Cat Food (1.2kg)", price: 425 },
  { barcode: "355", name: "Trixie Dog Treats (500g)", price: 285 },
  { barcode: "356", name: "Beaphar Cat Treats (35g)", price: 145 },
  { barcode: "357", name: "Pedigree Dentastix (180g)", price: 265 },
  { barcode: "358", name: "Trixie Pet Shampoo (250ml)", price: 295 },
  { barcode: "359", name: "Boltz Dog Collar", price: 185 },
  { barcode: "360", name: "Trixie Pet Bowl", price: 225 },
  
  // Stationery
  { barcode: "361", name: "Classmate Notebook (172pg)", price: 65 },
  { barcode: "362", name: "Apsara Pencils (10pc)", price: 40 },
  { barcode: "363", name: "Cello Pen (10pc)", price: 50 },
  { barcode: "364", name: "Fevicol (85g)", price: 45 },
  { barcode: "365", name: "Scissors", price: 35 },
  { barcode: "366", name: "Stapler", price: 95 },
  { barcode: "367", name: "Paper Clips (100pc)", price: 25 },
  { barcode: "368", name: "Post-it Notes (100pg)", price: 85 },
  { barcode: "369", name: "Highlighter Set (4pc)", price: 125 },
  { barcode: "370", name: "Whiteboard Marker (4pc)", price: 145 },
  
  // Batteries & Electronics
  { barcode: "371", name: "Duracell AA Battery (4pc)", price: 185 },
  { barcode: "372", name: "Eveready AA Battery (4pc)", price: 145 },
  { barcode: "373", name: "Duracell AAA Battery (4pc)", price: 175 },
  { barcode: "374", name: "9V Battery", price: 95 },
  { barcode: "375", name: "Coin Cell Battery (5pc)", price: 55 },
  { barcode: "376", name: "LED Bulb 9W", price: 125 },
  { barcode: "377", name: "LED Bulb 12W", price: 165 },
  { barcode: "378", name: "Tube Light 20W", price: 285 },
  { barcode: "379", name: "Extension Cord 3m", price: 245 },
  { barcode: "380", name: "Mobile Charging Cable", price: 145 },
  
  // Herbs & Spices (Whole)
  { barcode: "381", name: "Cumin Seeds (100g)", price: 65 },
  { barcode: "382", name: "Mustard Seeds (100g)", price: 45 },
  { barcode: "383", name: "Coriander Seeds (100g)", price: 40 },
  { barcode: "384", name: "Black Pepper (50g)", price: 85 },
  { barcode: "385", name: "Cinnamon Sticks (50g)", price: 95 },
  { barcode: "386", name: "Bay Leaves (20g)", price: 55 },
  { barcode: "387", name: "Star Anise (50g)", price: 125 },
  { barcode: "388", name: "Cardamom (50g)", price: 285 },
  { barcode: "389", name: "Cloves (50g)", price: 165 },
  { barcode: "390", name: "Fennel Seeds (100g)", price: 55 },
  
  // Cooking Essentials
  { barcode: "391", name: "Ghee (500ml)", price: 385 },
  { barcode: "392", name: "Amul Cream (250ml)", price: 85 },
  { barcode: "393", name: "Vinegar (500ml)", price: 45 },
  { barcode: "394", name: "Soy Sauce (200ml)", price: 65 },
  { barcode: "395", name: "Tomato Puree (200g)", price: 55 },
  { barcode: "396", name: "Pasta (500g)", price: 95 },
  { barcode: "397", name: "Vermicelli (200g)", price: 35 },
  { barcode: "398", name: "Tapioca Pearls (200g)", price: 45 },
  { barcode: "399", name: "Honey (500g)", price: 265 },
  { barcode: "400", name: "Peanut Butter (340g)", price: 185 },
];

export default function Checkout() {
  const navigate = useNavigate();
  const [barcode, setBarcode] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showPayment, setShowPayment] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleScan = () => {
    if (!barcode.trim()) {
      toast.error("Please enter a barcode");
      return;
    }

    const product = PRODUCTS.find(p => p.barcode === barcode.trim());
    
    if (!product) {
      toast.error("Product not found!");
      setBarcode("");
      return;
    }

    const existingItem = cart.find(item => item.barcode === barcode);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.barcode === barcode
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
      toast.success(`${product.name} quantity increased!`);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
      toast.success(`${product.name} added to cart!`);
    }
    
    // Voice feedback
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(`Item added. ${product.name}. Rupees ${product.price}`);
      speechSynthesis.speak(utterance);
    }
    
    setBarcode("");
  };

  const updateQuantity = (barcode: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.barcode === barcode) {
        const newQuantity = Math.max(0, item.quantity + delta);
        if (newQuantity === 0) {
          toast.info(`${item.name} removed from cart`);
        }
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeItem = (barcode: string) => {
    const item = cart.find(i => i.barcode === barcode);
    setCart(cart.filter(item => item.barcode !== barcode));
    if (item) {
      toast.info(`${item.name} removed from cart`);
    }
  };

  const clearCart = () => {
    setCart([]);
    toast.info("Cart cleared");
  };

  const handlePaymentSuccess = () => {
    setShowPayment(false);
    navigate("/payment-success", { state: { cart, total } });
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Background effects */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-blue-400/10 dark:bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-cyan-400/10 dark:bg-cyan-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="ghost"
            className="hover:bg-secondary"
            onClick={() => navigate("/")}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-display font-bold text-foreground text-center"
          >
            CartX Checkout
          </motion.h1>
          <div className="w-20" /> {/* Spacer */}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Scanning & Cart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Scanner */}
            <Card className="glass-strong p-6 shadow-medium">
              <h2 className="text-xl font-display font-semibold text-foreground mb-4 flex items-center">
                <Scan className="mr-2 h-5 w-5 text-primary" />
                Scan Product
              </h2>
              <div className="flex gap-3">
                <Input
                  type="text"
                  placeholder="Enter barcode or scan RFID..."
                  value={barcode}
                  onChange={(e) => setBarcode(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleScan()}
                  className="glass"
                />
                <Button onClick={handleScan} className="gradient-primary text-white shadow-medium hover:shadow-large transition-all">
                  <Scan className="h-4 w-4" />
                </Button>
              </div>
            </Card>

            {/* Cart Items */}
            <Card className="glass-strong p-6 max-h-[500px] overflow-y-auto shadow-medium">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-display font-semibold text-foreground flex items-center">
                  <ShoppingCart className="mr-2 h-5 w-5 text-primary" />
                  Cart ({cart.length})
                </h2>
                {cart.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearCart}
                    className="hover:bg-secondary"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear
                  </Button>
                )}
              </div>

              <AnimatePresence>
                {cart.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">Cart is empty. Start scanning!</p>
                ) : (
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <motion.div
                        key={item.barcode}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="glass p-4 rounded-xl"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="font-medium text-foreground">{item.name}</p>
                            <p className="text-sm text-muted-foreground">₹{item.price} each</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => updateQuantity(item.barcode, -1)}
                              className="h-8 w-8 p-0 hover:bg-secondary"
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <Badge className="bg-primary text-primary-foreground px-3">{item.quantity}</Badge>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => updateQuantity(item.barcode, 1)}
                              className="h-8 w-8 p-0 hover:bg-secondary"
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                            <p className="text-foreground font-bold w-20 text-right">
                              ₹{(item.price * item.quantity).toFixed(2)}
                            </p>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => removeItem(item.barcode)}
                              className="h-8 w-8 p-0 text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>

          {/* Right: Total & Payment */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <Card className="glass-strong p-8 sticky top-8 shadow-large">
              <h2 className="text-2xl font-display font-bold text-foreground mb-6">Order Summary</h2>
              
              <Separator className="my-6" />
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="font-medium text-foreground">₹<CountUp end={total} duration={0.5} decimals={2} /></span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax (0%)</span>
                  <span className="font-medium text-foreground">₹0.00</span>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="flex justify-between items-center mb-8">
                <span className="text-2xl font-display font-bold text-foreground">Total</span>
                <span className="text-4xl font-display font-bold text-primary">
                  ₹<CountUp end={total} duration={0.5} decimals={2} />
                </span>
              </div>

              <Button
                className="w-full gradient-primary text-white py-6 text-lg rounded-2xl shadow-large hover:shadow-xl transition-all"
                size="lg"
                disabled={cart.length === 0}
                onClick={() => setShowPayment(true)}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Proceed to Payment
              </Button>

              <p className="text-center text-muted-foreground text-sm mt-4">
                Secure checkout powered by Cashfree
              </p>
            </Card>
          </motion.div>
        </div>
      </div>

      <PaymentDialog
        open={showPayment}
        onOpenChange={setShowPayment}
        totalAmount={total}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
}
