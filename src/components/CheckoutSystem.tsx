import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Scan, Trash2, CreditCard, Wallet, Smartphone } from "lucide-react";
import { toast } from "sonner";
import PaymentDialog from "./PaymentDialog";

interface Product {
  barcode: string;
  name: string;
  price: number;
}

interface CartItem extends Product {
  quantity: number;
}

const PRODUCTS: Product[] = [
  // Dairy & Eggs (1-50)
  { barcode: "1", name: "Amul Toned Milk (1L)", price: 62 },
  { barcode: "2", name: "Mother Dairy Full Cream Milk (500ml)", price: 33 },
  { barcode: "3", name: "Amul Butter (100g)", price: 56 },
  { barcode: "4", name: "Amul Cheese Slices (200g)", price: 125 },
  { barcode: "5", name: "Britannia Cheese Cubes (200g)", price: 110 },
  { barcode: "6", name: "Fresh Eggs (6pcs)", price: 48 },
  { barcode: "7", name: "Fresh Eggs (12pcs)", price: 95 },
  { barcode: "8", name: "Amul Fresh Cream (250ml)", price: 85 },
  { barcode: "9", name: "Mother Dairy Curd (400g)", price: 40 },
  { barcode: "10", name: "Amul Dahi (200g)", price: 25 },
  { barcode: "11", name: "Nestle Milkmaid (400g)", price: 145 },
  { barcode: "12", name: "Amul Buttermilk (200ml)", price: 15 },
  { barcode: "13", name: "Mother Dairy Paneer (200g)", price: 85 },
  { barcode: "14", name: "Amul Mozzarella Cheese (200g)", price: 165 },
  { barcode: "15", name: "Britannia Cream (250ml)", price: 78 },
  { barcode: "16", name: "Nestle Milkmaid Tin (400g)", price: 148 },
  { barcode: "17", name: "Amul Taaza Toned Milk (1L)", price: 58 },
  { barcode: "18", name: "Mother Dairy Token Milk (500ml)", price: 30 },
  { barcode: "19", name: "Amul Gold Milk (500ml)", price: 33 },
  { barcode: "20", name: "Go Cheese Slices (400g)", price: 185 },
  { barcode: "21", name: "Amul Lite Milk (1L)", price: 60 },
  { barcode: "22", name: "Heritage Toned Milk (1L)", price: 59 },
  { barcode: "23", name: "Nandini Curd (400g)", price: 38 },
  { barcode: "24", name: "Amul Pizza Cheese (200g)", price: 135 },
  { barcode: "25", name: "Mother Dairy Ghee (500ml)", price: 285 },
  { barcode: "26", name: "Amul Pure Ghee (1L)", price: 565 },
  { barcode: "27", name: "Nestle Everyday Milk Powder (400g)", price: 195 },
  { barcode: "28", name: "Amul Spray Milk Powder (1kg)", price: 485 },
  { barcode: "29", name: "Mother Dairy Flavoured Milk (200ml)", price: 20 },
  { barcode: "30", name: "Amul Kool Milk (200ml)", price: 18 },
  { barcode: "31", name: "Britannia Yogurt (400g)", price: 42 },
  { barcode: "32", name: "Epigamia Greek Yogurt (90g)", price: 38 },
  { barcode: "33", name: "Mother Dairy Ice Cream (1L)", price: 265 },
  { barcode: "34", name: "Amul Ice Cream (1L)", price: 280 },
  { barcode: "35", name: "Vadilal Ice Cream (1L)", price: 245 },
  { barcode: "36", name: "Nestle A+ Milk (1L)", price: 64 },
  { barcode: "37", name: "Dynamix Dairy Milk (500ml)", price: 31 },
  { barcode: "38", name: "Kwality Walls Ice Cream (700ml)", price: 225 },
  { barcode: "39", name: "Havmor Ice Cream (1L)", price: 255 },
  { barcode: "40", name: "Mother Dairy Lassi (200ml)", price: 18 },
  { barcode: "41", name: "Amul Lassi (200ml)", price: 20 },
  { barcode: "42", name: "Nandini Ghee (500ml)", price: 275 },
  { barcode: "43", name: "Vijaya Milk (1L)", price: 58 },
  { barcode: "44", name: "Jersey Milk (500ml)", price: 32 },
  { barcode: "45", name: "Parag Milk (1L)", price: 60 },
  { barcode: "46", name: "Britannia Condensed Milk (400g)", price: 140 },
  { barcode: "47", name: "Amul Processed Cheese (500g)", price: 260 },
  { barcode: "48", name: "Mother Dairy Mishti Doi (85g)", price: 18 },
  { barcode: "49", name: "Amul Shrikhand (500g)", price: 95 },
  { barcode: "50", name: "Chitale Bandhu Shrikhand (200g)", price: 78 },

  // Bread & Bakery (51-100)
  { barcode: "51", name: "Britannia Bread (400g)", price: 40 },
  { barcode: "52", name: "Modern Bread (450g)", price: 42 },
  { barcode: "53", name: "Harvest Gold Bread (400g)", price: 38 },
  { barcode: "54", name: "Britannia Brown Bread (400g)", price: 48 },
  { barcode: "55", name: "Whole Wheat Bread (450g)", price: 45 },
  { barcode: "56", name: "Britannia Milk Bread (400g)", price: 42 },
  { barcode: "57", name: "English Oven Bread (400g)", price: 45 },
  { barcode: "58", name: "Multigrain Bread (400g)", price: 55 },
  { barcode: "59", name: "Britannia Pav (300g)", price: 35 },
  { barcode: "60", name: "Wibs Bread (400g)", price: 40 },
  { barcode: "61", name: "Britannia Bun (200g)", price: 30 },
  { barcode: "62", name: "Britannia Rusk (200g)", price: 35 },
  { barcode: "63", name: "Modern Rusk (200g)", price: 38 },
  { barcode: "64", name: "Parle Rusk (200g)", price: 32 },
  { barcode: "65", name: "Britannia Fruit Cake (250g)", price: 65 },
  { barcode: "66", name: "Britannia Plum Cake (250g)", price: 70 },
  { barcode: "67", name: "Monginis Cake (200g)", price: 85 },
  { barcode: "68", name: "Britannia Sandwich Bread (400g)", price: 50 },
  { barcode: "69", name: "Garlic Bread (200g)", price: 65 },
  { barcode: "70", name: "Dinner Rolls (6pcs)", price: 40 },
  { barcode: "71", name: "Croissant (2pcs)", price: 55 },
  { barcode: "72", name: "Britannia Kulcha (4pcs)", price: 38 },
  { barcode: "73", name: "Pizza Base (2pcs)", price: 48 },
  { barcode: "74", name: "Burger Buns (4pcs)", price: 42 },
  { barcode: "75", name: "Hot Dog Buns (6pcs)", price: 45 },
  { barcode: "76", name: "Britannia Biscuits Bourbon (120g)", price: 30 },
  { barcode: "77", name: "Parle-G (200g)", price: 20 },
  { barcode: "78", name: "Sunfeast Dark Fantasy (150g)", price: 50 },
  { barcode: "79", name: "Good Day Cookies (200g)", price: 40 },
  { barcode: "80", name: "Britannia 50-50 (200g)", price: 35 },
  { barcode: "81", name: "Hide & Seek (200g)", price: 45 },
  { barcode: "82", name: "Oreo Biscuits (150g)", price: 40 },
  { barcode: "83", name: "Parle Monaco (200g)", price: 25 },
  { barcode: "84", name: "Sunfeast Marie Light (250g)", price: 38 },
  { barcode: "85", name: "Britannia NutriChoice (200g)", price: 45 },
  { barcode: "86", name: "Britannia Treat Cream Wafers (150g)", price: 35 },
  { barcode: "87", name: "Unibic Cookies (150g)", price: 55 },
  { barcode: "88", name: "Karachi Bakery Biscuits (200g)", price: 85 },
  { barcode: "89", name: "Britannia Digestive (200g)", price: 42 },
  { barcode: "90", name: "Parle Krackjack (200g)", price: 30 },
  { barcode: "91", name: "Sunfeast Bounce (200g)", price: 35 },
  { barcode: "92", name: "Britannia Milk Bikis (200g)", price: 32 },
  { barcode: "93", name: "Cadbury Oreo (120g)", price: 30 },
  { barcode: "94", name: "McVitie's Digestive (200g)", price: 65 },
  { barcode: "95", name: "Parle Hide & Seek Milano (120g)", price: 30 },
  { barcode: "96", name: "Britannia Good Day Cashew (200g)", price: 48 },
  { barcode: "97", name: "Sunfeast Mom's Magic (200g)", price: 40 },
  { barcode: "98", name: "Britannia Tiger Krunch (200g)", price: 30 },
  { barcode: "99", name: "ITC Sunfeast Dream Cream (150g)", price: 35 },
  { barcode: "100", name: "Parle-20-20 Cookies (200g)", price: 28 },

  // Rice & Grains (101-150)
  { barcode: "101", name: "India Gate Basmati Rice (1kg)", price: 145 },
  { barcode: "102", name: "Daawat Basmati Rice (1kg)", price: 155 },
  { barcode: "103", name: "Kohinoor Basmati Rice (1kg)", price: 165 },
  { barcode: "104", name: "Fortune Basmati Rice (1kg)", price: 140 },
  { barcode: "105", name: "Tilda Basmati Rice (1kg)", price: 185 },
  { barcode: "106", name: "Sona Masoori Rice (1kg)", price: 68 },
  { barcode: "107", name: "Kolam Rice (1kg)", price: 72 },
  { barcode: "108", name: "Ponni Rice (1kg)", price: 65 },
  { barcode: "109", name: "Brown Rice (1kg)", price: 95 },
  { barcode: "110", name: "Organic Brown Rice (1kg)", price: 125 },
  { barcode: "111", name: "Red Rice (1kg)", price: 110 },
  { barcode: "112", name: "Black Rice (500g)", price: 145 },
  { barcode: "113", name: "Quinoa (500g)", price: 285 },
  { barcode: "114", name: "Rolled Oats (1kg)", price: 165 },
  { barcode: "115", name: "Quaker Oats (1kg)", price: 175 },
  { barcode: "116", name: "Saffola Oats (1kg)", price: 185 },
  { barcode: "117", name: "Bagrry's Oats (1kg)", price: 195 },
  { barcode: "118", name: "Steel Cut Oats (500g)", price: 145 },
  { barcode: "119", name: "Cornflakes (500g)", price: 145 },
  { barcode: "120", name: "Kellogg's Cornflakes (475g)", price: 185 },
  { barcode: "121", name: "Chocos (375g)", price: 165 },
  { barcode: "122", name: "Muesli (500g)", price: 225 },
  { barcode: "123", name: "Granola (400g)", price: 265 },
  { barcode: "124", name: "Wheat Flour (1kg)", price: 42 },
  { barcode: "125", name: "Aashirvaad Atta (5kg)", price: 245 },
  { barcode: "126", name: "Pillsbury Chakki Atta (5kg)", price: 255 },
  { barcode: "127", name: "Fortune Chakki Atta (5kg)", price: 235 },
  { barcode: "128", name: "Annapurna Atta (5kg)", price: 230 },
  { barcode: "129", name: "Nature Fresh Atta (5kg)", price: 240 },
  { barcode: "130", name: "Whole Wheat Atta (10kg)", price: 465 },
  { barcode: "131", name: "Multigrain Atta (1kg)", price: 68 },
  { barcode: "132", name: "Besan (1kg)", price: 85 },
  { barcode: "133", name: "Maida (1kg)", price: 38 },
  { barcode: "134", name: "Sooji/Rava (1kg)", price: 48 },
  { barcode: "135", name: "Poha (500g)", price: 35 },
  { barcode: "136", name: "Upma Mix (500g)", price: 45 },
  { barcode: "137", name: "Vermicelli (400g)", price: 42 },
  { barcode: "138", name: "Idli Rava (1kg)", price: 55 },
  { barcode: "139", name: "Dosa Mix (500g)", price: 65 },
  { barcode: "140", name: "Ragi Flour (500g)", price: 55 },
  { barcode: "141", name: "Jowar Flour (500g)", price: 48 },
  { barcode: "142", name: "Bajra Flour (500g)", price: 45 },
  { barcode: "143", name: "Rice Flour (1kg)", price: 52 },
  { barcode: "144", name: "Corn Flour (200g)", price: 38 },
  { barcode: "145", name: "Sabudana (500g)", price: 65 },
  { barcode: "146", name: "Daliya (500g)", price: 48 },
  { barcode: "147", name: "Barley (500g)", price: 52 },
  { barcode: "148", name: "Millets Mix (500g)", price: 75 },
  { barcode: "149", name: "Buckwheat Flour (500g)", price: 85 },
  { barcode: "150", name: "Amaranth Flour (500g)", price: 95 },

  // Pulses & Dals (151-200)
  { barcode: "151", name: "Toor Dal (1kg)", price: 145 },
  { barcode: "152", name: "Moong Dal (1kg)", price: 135 },
  { barcode: "153", name: "Chana Dal (1kg)", price: 125 },
  { barcode: "154", name: "Urad Dal (1kg)", price: 155 },
  { barcode: "155", name: "Masoor Dal (1kg)", price: 115 },
  { barcode: "156", name: "Kabuli Chana (1kg)", price: 165 },
  { barcode: "157", name: "Rajma (1kg)", price: 185 },
  { barcode: "158", name: "White Lobia (500g)", price: 75 },
  { barcode: "159", name: "Black Chana (500g)", price: 65 },
  { barcode: "160", name: "Green Moong Whole (1kg)", price: 145 },
  { barcode: "161", name: "Yellow Moong Dal (1kg)", price: 130 },
  { barcode: "162", name: "Split Urad Dal (1kg)", price: 148 },
  { barcode: "163", name: "Black Urad Whole (1kg)", price: 165 },
  { barcode: "164", name: "Arhar Dal (1kg)", price: 142 },
  { barcode: "165", name: "Panchratna Dal Mix (500g)", price: 85 },
  { barcode: "166", name: "Mixed Dal (1kg)", price: 138 },
  { barcode: "167", name: "Moth Dal (500g)", price: 72 },
  { barcode: "168", name: "Kulthi Dal (500g)", price: 68 },
  { barcode: "169", name: "Masoor Malka (1kg)", price: 118 },
  { barcode: "170", name: "Green Peas Dry (500g)", price: 78 },
  { barcode: "171", name: "Black Eyed Peas (500g)", price: 72 },
  { barcode: "172", name: "Soya Chunks (200g)", price: 45 },
  { barcode: "173", name: "Soya Granules (500g)", price: 85 },
  { barcode: "174", name: "Roasted Chana (200g)", price: 48 },
  { barcode: "175", name: "Peanuts Raw (500g)", price: 95 },
  { barcode: "176", name: "Peanuts Roasted (200g)", price: 52 },
  { barcode: "177", name: "Cashew Nuts (200g)", price: 165 },
  { barcode: "178", name: "Almonds (200g)", price: 185 },
  { barcode: "179", name: "Walnuts (200g)", price: 245 },
  { barcode: "180", name: "Pistachios (100g)", price: 165 },
  { barcode: "181", name: "Raisins (250g)", price: 125 },
  { barcode: "182", name: "Dates (250g)", price: 95 },
  { barcode: "183", name: "Figs Dried (200g)", price: 185 },
  { barcode: "184", name: "Apricots Dried (200g)", price: 165 },
  { barcode: "185", name: "Prunes (200g)", price: 145 },
  { barcode: "186", name: "Mixed Dry Fruits (250g)", price: 265 },
  { barcode: "187", name: "Melon Seeds (100g)", price: 55 },
  { barcode: "188", name: "Pumpkin Seeds (100g)", price: 68 },
  { barcode: "189", name: "Sunflower Seeds (100g)", price: 52 },
  { barcode: "190", name: "Chia Seeds (100g)", price: 95 },
  { barcode: "191", name: "Flax Seeds (200g)", price: 75 },
  { barcode: "192", name: "Sesame Seeds (200g)", price: 65 },
  { barcode: "193", name: "Poppy Seeds (100g)", price: 125 },
  { barcode: "194", name: "Watermelon Seeds (100g)", price: 48 },
  { barcode: "195", name: "Fox Nuts (100g)", price: 145 },
  { barcode: "196", name: "Pine Nuts (100g)", price: 285 },
  { barcode: "197", name: "Brazil Nuts (100g)", price: 245 },
  { barcode: "198", name: "Macadamia Nuts (100g)", price: 365 },
  { barcode: "199", name: "Hazelnuts (100g)", price: 225 },
  { barcode: "200", name: "Pecan Nuts (100g)", price: 285 },

  // Cooking Oil (201-230)
  { barcode: "201", name: "Fortune Sunflower Oil (1L)", price: 185 },
  { barcode: "202", name: "Saffola Gold Oil (1L)", price: 245 },
  { barcode: "203", name: "Sundrop Oil (1L)", price: 175 },
  { barcode: "204", name: "Gemini Oil (1L)", price: 168 },
  { barcode: "205", name: "Freedom Oil (1L)", price: 172 },
  { barcode: "206", name: "Dhara Mustard Oil (1L)", price: 195 },
  { barcode: "207", name: "Fortune Mustard Oil (1L)", price: 185 },
  { barcode: "208", name: "KS Mustard Oil (1L)", price: 178 },
  { barcode: "209", name: "Coconut Oil (500ml)", price: 165 },
  { barcode: "210", name: "Parachute Coconut Oil (500ml)", price: 185 },
  { barcode: "211", name: "KLF Coconut Oil (500ml)", price: 175 },
  { barcode: "212", name: "Extra Virgin Olive Oil (500ml)", price: 485 },
  { barcode: "213", name: "Figaro Olive Oil (500ml)", price: 465 },
  { barcode: "214", name: "Borges Olive Oil (500ml)", price: 525 },
  { barcode: "215", name: "Del Monte Olive Oil (500ml)", price: 445 },
  { barcode: "216", name: "Rice Bran Oil (1L)", price: 245 },
  { barcode: "217", name: "Groundnut Oil (1L)", price: 195 },
  { barcode: "218", name: "Sesame Oil (500ml)", price: 165 },
  { barcode: "219", name: "Soybean Oil (1L)", price: 155 },
  { barcode: "220", name: "Palm Oil (1L)", price: 145 },
  { barcode: "221", name: "Avocado Oil (250ml)", price: 385 },
  { barcode: "222", name: "Gingelly Oil (500ml)", price: 185 },
  { barcode: "223", name: "Castor Oil (200ml)", price: 145 },
  { barcode: "224", name: "Almond Oil (100ml)", price: 265 },
  { barcode: "225", name: "Canola Oil (1L)", price: 225 },
  { barcode: "226", name: "Sunflower Oil Pouch (1L)", price: 175 },
  { barcode: "227", name: "Refined Oil (5L)", price: 865 },
  { barcode: "228", name: "Fortune Rice Bran Oil (1L)", price: 255 },
  { barcode: "229", name: "Saffola Active Oil (1L)", price: 265 },
  { barcode: "230", name: "Dhara Refined Oil (1L)", price: 168 },

  // Spices & Masala (231-300)
  { barcode: "231", name: "MDH Garam Masala (100g)", price: 95 },
  { barcode: "232", name: "Everest Garam Masala (100g)", price: 92 },
  { barcode: "233", name: "Catch Garam Masala (100g)", price: 88 },
  { barcode: "234", name: "Red Chilli Powder (200g)", price: 85 },
  { barcode: "235", name: "Turmeric Powder (200g)", price: 78 },
  { barcode: "236", name: "Coriander Powder (200g)", price: 65 },
  { barcode: "237", name: "Cumin Powder (100g)", price: 72 },
  { barcode: "238", name: "MDH Chana Masala (100g)", price: 88 },
  { barcode: "239", name: "Everest Kitchen King (100g)", price: 92 },
  { barcode: "240", name: "MDH Pav Bhaji Masala (100g)", price: 85 },
  { barcode: "241", name: "Catch Chat Masala (100g)", price: 78 },
  { barcode: "242", name: "Black Pepper Powder (100g)", price: 125 },
  { barcode: "243", name: "Cinnamon Sticks (50g)", price: 85 },
  { barcode: "244", name: "Cardamom Green (50g)", price: 265 },
  { barcode: "245", name: "Cloves (50g)", price: 145 },
  { barcode: "246", name: "Bay Leaf (20g)", price: 42 },
  { barcode: "247", name: "Dry Red Chilli (100g)", price: 65 },
  { barcode: "248", name: "Mustard Seeds (200g)", price: 58 },
  { barcode: "249", name: "Fenugreek Seeds (100g)", price: 48 },
  { barcode: "250", name: "Fennel Seeds (200g)", price: 85 },
  { barcode: "251", name: "Cumin Seeds (200g)", price: 135 },
  { barcode: "252", name: "Coriander Seeds (200g)", price: 55 },
  { barcode: "253", name: "Carom Seeds (100g)", price: 52 },
  { barcode: "254", name: "Star Anise (50g)", price: 125 },
  { barcode: "255", name: "Nutmeg Whole (25g)", price: 145 },
  { barcode: "256", name: "Mace (25g)", price: 185 },
  { barcode: "257", name: "Curry Leaves Dried (25g)", price: 48 },
  { barcode: "258", name: "Kasuri Methi (50g)", price: 52 },
  { barcode: "259", name: "Asafoetida (50g)", price: 165 },
  { barcode: "260", name: "Saffron (1g)", price: 385 },
  { barcode: "261", name: "White Pepper Powder (50g)", price: 125 },
  { barcode: "262", name: "MDH Biryani Masala (100g)", price: 95 },
  { barcode: "263", name: "Everest Sabji Masala (100g)", price: 88 },
  { barcode: "264", name: "MDH Tandoori Masala (100g)", price: 92 },
  { barcode: "265", name: "Catch Chicken Masala (100g)", price: 85 },
  { barcode: "266", name: "MDH Fish Curry Masala (100g)", price: 88 },
  { barcode: "267", name: "Everest Meat Masala (100g)", price: 95 },
  { barcode: "268", name: "MDH Kashmiri Mirch (100g)", price: 98 },
  { barcode: "269", name: "Black Salt (200g)", price: 35 },
  { barcode: "270", name: "Rock Salt (500g)", price: 45 },
  { barcode: "271", name: "Tata Salt (1kg)", price: 22 },
  { barcode: "272", name: "Tata Salt Lite (1kg)", price: 48 },
  { barcode: "273", name: "Himalayan Pink Salt (500g)", price: 125 },
  { barcode: "274", name: "Sea Salt (500g)", price: 85 },
  { barcode: "275", name: "Iodized Salt (1kg)", price: 20 },
  { barcode: "276", name: "MDH Sambhar Masala (100g)", price: 85 },
  { barcode: "277", name: "Rasam Powder (100g)", price: 78 },
  { barcode: "278", name: "MDH Rajma Masala (100g)", price: 88 },
  { barcode: "279", name: "Everest Pani Puri Masala (100g)", price: 72 },
  { barcode: "280", name: "Amchur Powder (100g)", price: 85 },
  { barcode: "281", name: "Ginger Powder (100g)", price: 68 },
  { barcode: "282", name: "Garlic Powder (100g)", price: 75 },
  { barcode: "283", name: "Onion Powder (100g)", price: 72 },
  { barcode: "284", name: "Oregano (25g)", price: 65 },
  { barcode: "285", name: "Basil Dried (25g)", price: 68 },
  { barcode: "286", name: "Thyme Dried (25g)", price: 72 },
  { barcode: "287", name: "Rosemary Dried (25g)", price: 75 },
  { barcode: "288", name: "Mixed Herbs (25g)", price: 78 },
  { barcode: "289", name: "Italian Seasoning (25g)", price: 82 },
  { barcode: "290", name: "Paprika (50g)", price: 95 },
  { barcode: "291", name: "Cajun Spice (50g)", price: 125 },
  { barcode: "292", name: "Taco Seasoning (50g)", price: 115 },
  { barcode: "293", name: "BBQ Spice Mix (50g)", price: 105 },
  { barcode: "294", name: "Ginger Garlic Paste (200g)", price: 58 },
  { barcode: "295", name: "Green Chilli Paste (200g)", price: 45 },
  { barcode: "296", name: "Tamarind Paste (200g)", price: 68 },
  { barcode: "297", name: "Mint Chutney (200g)", price: 52 },
  { barcode: "298", name: "Coriander Chutney (200g)", price: 48 },
  { barcode: "299", name: "Coconut Chutney Powder (100g)", price: 65 },
  { barcode: "300", name: "Pickle Masala (100g)", price: 72 },

  // Tea & Coffee (301-350)
  { barcode: "301", name: "Tata Tea Gold (250g)", price: 165 },
  { barcode: "302", name: "Tata Tea Premium (250g)", price: 148 },
  { barcode: "303", name: "Brooke Bond Red Label (250g)", price: 152 },
  { barcode: "304", name: "Society Tea (250g)", price: 145 },
  { barcode: "305", name: "Wagh Bakri Tea (250g)", price: 142 },
  { barcode: "306", name: "Lipton Green Tea (25 Bags)", price: 185 },
  { barcode: "307", name: "Taj Mahal Tea (250g)", price: 168 },
  { barcode: "308", name: "Tetley Green Tea (30 Bags)", price: 195 },
  { barcode: "309", name: "Organic India Tulsi Tea (25 Bags)", price: 165 },
  { barcode: "310", name: "Twinings Tea (25 Bags)", price: 285 },
  { barcode: "311", name: "Tazo Tea (20 Bags)", price: 325 },
  { barcode: "312", name: "Girnar Tea (250g)", price: 138 },
  { barcode: "313", name: "Brooke Bond Taj (100g)", price: 72 },
  { barcode: "314", name: "Lipton Yellow Label Tea (250g)", price: 175 },
  { barcode: "315", name: "Chamomile Tea (25 Bags)", price: 245 },
  { barcode: "316", name: "Masala Tea Powder (200g)", price: 165 },
  { barcode: "317", name: "Ginger Tea (200g)", price: 155 },
  { barcode: "318", name: "Lemon Tea (200g)", price: 148 },
  { barcode: "319", name: "Earl Grey Tea (25 Bags)", price: 265 },
  { barcode: "320", name: "Oolong Tea (100g)", price: 385 },
  { barcode: "321", name: "White Tea (50g)", price: 445 },
  { barcode: "322", name: "Nescafe Classic Coffee (50g)", price: 165 },
  { barcode: "323", name: "Bru Instant Coffee (50g)", price: 155 },
  { barcode: "324", name: "Nescafe Gold (50g)", price: 285 },
  { barcode: "325", name: "Davidoff Coffee (50g)", price: 425 },
  { barcode: "326", name: "Blue Tokai Coffee (250g)", price: 565 },
  { barcode: "327", name: "Lavazza Coffee (200g)", price: 685 },
  { barcode: "328", name: "Starbucks Coffee (200g)", price: 725 },
  { barcode: "329", name: "Bru Gold Coffee (100g)", price: 245 },
  { barcode: "330", name: "Continental Coffee (100g)", price: 185 },
  { barcode: "331", name: "Nescafe Sunrise (50g)", price: 145 },
  { barcode: "332", name: "Coffee Beans (250g)", price: 465 },
  { barcode: "333", name: "Filter Coffee Powder (200g)", price: 265 },
  { barcode: "334", name: "Narasus Coffee (200g)", price: 245 },
  { barcode: "335", name: "Leo Coffee (200g)", price: 225 },
  { barcode: "336", name: "Cothas Coffee (200g)", price: 285 },
  { barcode: "337", name: "Espresso Coffee Beans (250g)", price: 585 },
  { barcode: "338", name: "Cappuccino Mix (200g)", price: 265 },
  { barcode: "339", name: "Mocha Coffee Mix (200g)", price: 285 },
  { barcode: "340", name: "Hot Chocolate Mix (200g)", price: 245 },
  { barcode: "341", name: "Green Coffee Beans (200g)", price: 385 },
  { barcode: "342", name: "Chicory Powder (200g)", price: 125 },
  { barcode: "343", name: "Horlicks (500g)", price: 285 },
  { barcode: "344", name: "Bournvita (500g)", price: 265 },
  { barcode: "345", name: "Complan (500g)", price: 385 },
  { barcode: "346", name: "Boost (500g)", price: 295 },
  { barcode: "347", name: "Milo (400g)", price: 245 },
  { barcode: "348", name: "Ovaltine (400g)", price: 265 },
  { barcode: "349", name: "Protinex (250g)", price: 465 },
  { barcode: "350", name: "Maltova (500g)", price: 245 },

  // Beverages & Drinks (351-400)
  { barcode: "351", name: "Coca Cola (2L)", price: 95 },
  { barcode: "352", name: "Pepsi (2L)", price: 90 },
  { barcode: "353", name: "Sprite (2L)", price: 90 },
  { barcode: "354", name: "Fanta (2L)", price: 90 },
  { barcode: "355", name: "Thumbs Up (2L)", price: 90 },
  { barcode: "356", name: "Limca (2L)", price: 90 },
  { barcode: "357", name: "Mountain Dew (2L)", price: 90 },
  { barcode: "358", name: "7Up (2L)", price: 85 },
  { barcode: "359", name: "Mirinda (2L)", price: 85 },
  { barcode: "360", name: "Frooti (1L)", price: 60 },
  { barcode: "361", name: "Maaza (1L)", price: 65 },
  { barcode: "362", name: "Slice (1L)", price: 58 },
  { barcode: "363", name: "Real Juice (1L)", price: 125 },
  { barcode: "364", name: "Tropicana Juice (1L)", price: 145 },
  { barcode: "365", name: "Paper Boat Drink (250ml)", price: 35 },
  { barcode: "366", name: "Rasna Concentrate (750ml)", price: 165 },
  { barcode: "367", name: "Tang (750g)", price: 285 },
  { barcode: "368", name: "Red Bull (250ml)", price: 125 },
  { barcode: "369", name: "Monster Energy (500ml)", price: 165 },
  { barcode: "370", name: "Sting Energy (250ml)", price: 40 },
  { barcode: "371", name: "Gatorade (500ml)", price: 70 },
  { barcode: "372", name: "Electral Powder (21g)", price: 28 },
  { barcode: "373", name: "Glucon-D (450g)", price: 165 },
  { barcode: "374", name: "Rooh Afza (750ml)", price: 185 },
  { barcode: "375", name: "Kissan Squash (750ml)", price: 165 },
  { barcode: "376", name: "Mapro Squash (750ml)", price: 175 },
  { barcode: "377", name: "Bisleri Water (1L)", price: 20 },
  { barcode: "378", name: "Aquafina Water (1L)", price: 20 },
  { barcode: "379", name: "Kinley Water (1L)", price: 20 },
  { barcode: "380", name: "Evian Water (1L)", price: 125 },
  { barcode: "381", name: "Perrier Sparkling (750ml)", price: 165 },
  { barcode: "382", name: "Coconut Water (200ml)", price: 35 },
  { barcode: "383", name: "Appy Fizz (250ml)", price: 35 },
  { barcode: "384", name: "B Natural Juice (1L)", price: 135 },
  { barcode: "385", name: "Del Monte Juice (1L)", price: 145 },
  { barcode: "386", name: "Minute Maid (1L)", price: 125 },
  { barcode: "387", name: "Nescafe Cold Coffee (200ml)", price: 55 },
  { barcode: "388", name: "Bru Cold Coffee (200ml)", price: 48 },
  { barcode: "389", name: "Cafe Coffee Day (200ml)", price: 65 },
  { barcode: "390", name: "Chocolate Milk (200ml)", price: 42 },
  { barcode: "391", name: "Flavored Milkshake (200ml)", price: 45 },
  { barcode: "392", name: "Lassi (200ml)", price: 35 },
  { barcode: "393", name: "Buttermilk (200ml)", price: 18 },
  { barcode: "394", name: "Jaljeera Drink (200ml)", price: 25 },
  { barcode: "395", name: "Aam Panna (200ml)", price: 30 },
  { barcode: "396", name: "Nimbu Pani Mix (200g)", price: 85 },
  { barcode: "397", name: "Strawberry Syrup (700ml)", price: 125 },
  { barcode: "398", name: "Chocolate Syrup (700ml)", price: 145 },
  { barcode: "399", name: "Rose Syrup (700ml)", price: 115 },
  { barcode: "400", name: "Vanilla Syrup (700ml)", price: 135 },

  // Sauces & Condiments (401-450)
  { barcode: "401", name: "Maggi Tomato Ketchup (1kg)", price: 165 },
  { barcode: "402", name: "Kissan Tomato Ketchup (1kg)", price: 158 },
  { barcode: "403", name: "Tops Tomato Sauce (1kg)", price: 145 },
  { barcode: "404", name: "Heinz Tomato Ketchup (900g)", price: 285 },
  { barcode: "405", name: "Del Monte Ketchup (1kg)", price: 175 },
  { barcode: "406", name: "Chilli Sauce (200g)", price: 65 },
  { barcode: "407", name: "Soy Sauce (200ml)", price: 75 },
  { barcode: "408", name: "Schezwan Sauce (200g)", price: 78 },
  { barcode: "409", name: "Green Chilli Sauce (200g)", price: 68 },
  { barcode: "410", name: "Hot & Sweet Sauce (200g)", price: 72 },
  { barcode: "411", name: "Worcestershire Sauce (200ml)", price: 125 },
  { barcode: "412", name: "Tabasco Sauce (150ml)", price: 285 },
  { barcode: "413", name: "BBQ Sauce (300g)", price: 145 },
  { barcode: "414", name: "Mayonnaise (250g)", price: 95 },
  { barcode: "415", name: "Veeba Mayo (250g)", price: 105 },
  { barcode: "416", name: "Funfoods Mayo (250g)", price: 98 },
  { barcode: "417", name: "Mustard Sauce (200g)", price: 85 },
  { barcode: "418", name: "Mint Mayo (200g)", price: 115 },
  { barcode: "419", name: "Chipotle Mayo (200g)", price: 125 },
  { barcode: "420", name: "Thousand Island (200g)", price: 135 },
  { barcode: "421", name: "Ranch Dressing (200g)", price: 145 },
  { barcode: "422", name: "Caesar Dressing (200g)", price: 155 },
  { barcode: "423", name: "Italian Dressing (200g)", price: 138 },
  { barcode: "424", name: "Balsamic Vinegar (250ml)", price: 265 },
  { barcode: "425", name: "Apple Cider Vinegar (500ml)", price: 185 },
  { barcode: "426", name: "White Vinegar (500ml)", price: 68 },
  { barcode: "427", name: "Pasta Sauce (400g)", price: 165 },
  { barcode: "428", name: "Pizza Sauce (200g)", price: 95 },
  { barcode: "429", name: "Marinara Sauce (400g)", price: 185 },
  { barcode: "430", name: "Pesto Sauce (200g)", price: 285 },
  { barcode: "431", name: "Alfredo Sauce (400g)", price: 245 },
  { barcode: "432", name: "Cheese Spread (200g)", price: 135 },
  { barcode: "433", name: "Nutella (350g)", price: 385 },
  { barcode: "434", name: "Peanut Butter (340g)", price: 265 },
  { barcode: "435", name: "Almond Butter (200g)", price: 465 },
  { barcode: "436", name: "Cashew Butter (200g)", price: 485 },
  { barcode: "437", name: "Jam Mixed Fruit (500g)", price: 165 },
  { barcode: "438", name: "Strawberry Jam (500g)", price: 175 },
  { barcode: "439", name: "Mango Jam (500g)", price: 168 },
  { barcode: "440", name: "Honey (500g)", price: 285 },
  { barcode: "441", name: "Dabur Honey (500g)", price: 295 },
  { barcode: "442", name: "Patanjali Honey (500g)", price: 265 },
  { barcode: "443", name: "Organic Honey (250g)", price: 285 },
  { barcode: "444", name: "Pickle Mixed (400g)", price: 125 },
  { barcode: "445", name: "Mango Pickle (400g)", price: 135 },
  { barcode: "446", name: "Lime Pickle (400g)", price: 128 },
  { barcode: "447", name: "Garlic Pickle (400g)", price: 145 },
  { barcode: "448", name: "Chilli Pickle (400g)", price: 138 },
  { barcode: "449", name: "Ginger Pickle (400g)", price: 142 },
  { barcode: "450", name: "Murabba (500g)", price: 165 },

  // Snacks & Namkeen (451-550)
  { barcode: "451", name: "Lays Chips (90g)", price: 40 },
  { barcode: "452", name: "Kurkure (90g)", price: 40 },
  { barcode: "453", name: "Bingo Chips (90g)", price: 35 },
  { barcode: "454", name: "Pringles (110g)", price: 125 },
  { barcode: "455", name: "Doritos (90g)", price: 65 },
  { barcode: "456", name: "Uncle Chips (90g)", price: 40 },
  { barcode: "457", name: "Balaji Wafers (135g)", price: 45 },
  { barcode: "458", name: "Bikaji Bhujia (200g)", price: 65 },
  { barcode: "459", name: "Haldiram Namkeen (200g)", price: 78 },
  { barcode: "460", name: "Aloo Bhujia (200g)", price: 72 },
  { barcode: "461", name: "Moong Dal (200g)", price: 68 },
  { barcode: "462", name: "Chanachur (200g)", price: 65 },
  { barcode: "463", name: "Cornflakes Mixture (200g)", price: 75 },
  { barcode: "464", name: "Chivda (200g)", price: 72 },
  { barcode: "465", name: "Poha Mixture (200g)", price: 68 },
  { barcode: "466", name: "Navratan Mix (200g)", price: 85 },
  { barcode: "467", name: "Khatta Meetha (200g)", price: 78 },
  { barcode: "468", name: "Sev Bhujia (200g)", price: 70 },
  { barcode: "469", name: "Ratlami Sev (200g)", price: 75 },
  { barcode: "470", name: "Palak Sev (200g)", price: 78 },
  { barcode: "471", name: "Chakli (200g)", price: 72 },
  { barcode: "472", name: "Mathri (200g)", price: 68 },
  { barcode: "473", name: "Soan Papdi (250g)", price: 95 },
  { barcode: "474", name: "Kaju Katli (250g)", price: 385 },
  { barcode: "475", name: "Badam Barfi (250g)", price: 365 },
  { barcode: "476", name: "Gulab Jamun (1kg)", price: 285 },
  { barcode: "477", name: "Rasgulla (1kg)", price: 245 },
  { barcode: "478", name: "Jalebi (250g)", price: 125 },
  { barcode: "479", name: "Ladoo (250g)", price: 165 },
  { barcode: "480", name: "Mysore Pak (250g)", price: 185 },
  { barcode: "481", name: "Peda (250g)", price: 145 },
  { barcode: "482", name: "Sandesh (250g)", price: 165 },
  { barcode: "483", name: "Rasmalai (500g)", price: 285 },
  { barcode: "484", name: "Kala Jamun (1kg)", price: 295 },
  { barcode: "485", name: "Balushahi (250g)", price: 125 },
  { barcode: "486", name: "Gujiya (250g)", price: 145 },
  { barcode: "487", name: "Malpua (250g)", price: 135 },
  { barcode: "488", name: "Rasgulla Tin (1kg)", price: 265 },
  { barcode: "489", name: "Popcorn Plain (60g)", price: 30 },
  { barcode: "490", name: "Popcorn Butter (60g)", price: 35 },
  { barcode: "491", name: "Popcorn Caramel (60g)", price: 40 },
  { barcode: "492", name: "Cheetos (90g)", price: 40 },
  { barcode: "493", name: "Nachos (90g)", price: 65 },
  { barcode: "494", name: "Tortilla Chips (100g)", price: 75 },
  { barcode: "495", name: "Banana Chips (200g)", price: 85 },
  { barcode: "496", name: "Tapioca Chips (200g)", price: 78 },
  { barcode: "497", name: "Jackfruit Chips (150g)", price: 125 },
  { barcode: "498", name: "Murukku (200g)", price: 72 },
  { barcode: "499", name: "Ribbon Pakoda (200g)", price: 85 },
  { barcode: "500", name: "Thattai (200g)", price: 68 },
  { barcode: "501", name: "Upma Kozhukattai (200g)", price: 75 },
  { barcode: "502", name: "Mixture South Indian (200g)", price: 78 },
  { barcode: "503", name: "Karasev (200g)", price: 72 },
  { barcode: "504", name: "Chegodi (200g)", price: 70 },
  { barcode: "505", name: "Kara Boondhi (200g)", price: 68 },
  { barcode: "506", name: "Butter Murukku (200g)", price: 82 },
  { barcode: "507", name: "Omapodi (200g)", price: 75 },
  { barcode: "508", name: "Seedai (200g)", price: 78 },
  { barcode: "509", name: "Masala Peanuts (200g)", price: 85 },
  { barcode: "510", name: "Roasted Makhana (50g)", price: 95 },
  { barcode: "511", name: "Trail Mix (200g)", price: 265 },
  { barcode: "512", name: "Protein Bar (40g)", price: 85 },
  { barcode: "513", name: "Granola Bar (40g)", price: 65 },
  { barcode: "514", name: "Cereal Bar (25g)", price: 30 },
  { barcode: "515", name: "Energy Bar (40g)", price: 75 },
  { barcode: "516", name: "Fruit & Nut Bar (40g)", price: 95 },
  { barcode: "517", name: "Chocolate Bar Dairy Milk (40g)", price: 40 },
  { barcode: "518", name: "Cadbury 5 Star (45g)", price: 25 },
  { barcode: "519", name: "KitKat (40g)", price: 30 },
  { barcode: "520", name: "Munch (40g)", price: 20 },
  { barcode: "521", name: "Snickers (50g)", price: 35 },
  { barcode: "522", name: "Mars (50g)", price: 35 },
  { barcode: "523", name: "Twix (50g)", price: 35 },
  { barcode: "524", name: "Bounty (57g)", price: 40 },
  { barcode: "525", name: "Milkybar (25g)", price: 25 },
  { barcode: "526", name: "Perk (28g)", price: 15 },
  { barcode: "527", name: "Eclairs (200g)", price: 50 },
  { barcode: "528", name: "Alpenliebe (200g)", price: 55 },
  { barcode: "529", name: "Mentos (200g)", price: 60 },
  { barcode: "530", name: "Pulse Candy (200g)", price: 48 },
  { barcode: "531", name: "Mango Bite (200g)", price: 45 },
  { barcode: "532", name: "Coffee Bite (200g)", price: 48 },
  { barcode: "533", name: "Coffy Bite (200g)", price: 50 },
  { barcode: "534", name: "Polo (25g)", price: 10 },
  { barcode: "535", name: "Center Fresh (10pcs)", price: 20 },
  { barcode: "536", name: "Orbit Gum (14g)", price: 25 },
  { barcode: "537", name: "Happydent (10pcs)", price: 20 },
  { barcode: "538", name: "Boomer (6pcs)", price: 10 },
  { barcode: "539", name: "Big Babol (6pcs)", price: 10 },
  { barcode: "540", name: "Candyman (200g)", price: 52 },
  { barcode: "541", name: "Lollipop (100g)", price: 40 },
  { barcode: "542", name: "Jelly Candy (200g)", price: 55 },
  { barcode: "543", name: "Gummy Bears (200g)", price: 125 },
  { barcode: "544", name: "Fruit Chews (200g)", price: 65 },
  { barcode: "545", name: "Cotton Candy (50g)", price: 35 },
  { barcode: "546", name: "Marshmallow (150g)", price: 95 },
  { barcode: "547", name: "Toffees Mixed (200g)", price: 58 },
  { barcode: "548", name: "Ferrero Rocher (3pcs)", price: 125 },
  { barcode: "549", name: "Lindt Chocolate (100g)", price: 485 },
  { barcode: "550", name: "Toblerone (100g)", price: 365 },

  // Pasta & Noodles (551-600)
  { barcode: "551", name: "Maggi Noodles (280g)", price: 56 },
  { barcode: "552", name: "Yippee Noodles (240g)", price: 48 },
  { barcode: "553", name: "Top Ramen (280g)", price: 52 },
  { barcode: "554", name: "Sunfeast Yippee (280g)", price: 55 },
  { barcode: "555", name: "Knorr Soupy Noodles (280g)", price: 62 },
  { barcode: "556", name: "Wai Wai Noodles (240g)", price: 45 },
  { barcode: "557", name: "Chings Noodles (240g)", price: 58 },
  { barcode: "558", name: "Maggi Atta Noodles (280g)", price: 62 },
  { barcode: "559", name: "Maggi Cuppa Noodles (70g)", price: 35 },
  { barcode: "560", name: "Pasta Penne (500g)", price: 85 },
  { barcode: "561", name: "Pasta Macaroni (500g)", price: 82 },
  { barcode: "562", name: "Pasta Fusilli (500g)", price: 88 },
  { barcode: "563", name: "Pasta Spaghetti (500g)", price: 95 },
  { barcode: "564", name: "Pasta Farfalle (500g)", price: 92 },
  { barcode: "565", name: "Whole Wheat Pasta (500g)", price: 125 },
  { barcode: "566", name: "Durum Wheat Pasta (500g)", price: 145 },
  { barcode: "567", name: "Barilla Pasta (500g)", price: 285 },
  { barcode: "568", name: "Del Monte Pasta (500g)", price: 125 },
  { barcode: "569", name: "Borges Pasta (500g)", price: 165 },
  { barcode: "570", name: "Lasagna Sheets (250g)", price: 145 },
  { barcode: "571", name: "Vermicelli Plain (200g)", price: 38 },
  { barcode: "572", name: "Vermicelli Roasted (200g)", price: 42 },
  { barcode: "573", name: "Hakka Noodles (200g)", price: 52 },
  { barcode: "574", name: "Rice Noodles (200g)", price: 68 },
  { barcode: "575", name: "Glass Noodles (200g)", price: 95 },
  { barcode: "576", name: "Udon Noodles (200g)", price: 125 },
  { barcode: "577", name: "Soba Noodles (200g)", price: 165 },
  { barcode: "578", name: "Ramen Noodles (200g)", price: 145 },
  { barcode: "579", name: "Egg Noodles (200g)", price: 75 },
  { barcode: "580", name: "Buckwheat Noodles (200g)", price: 185 },
  { barcode: "581", name: "Chowmein Noodles (200g)", price: 58 },
  { barcode: "582", name: "Instant Ramen Bowl (90g)", price: 65 },
  { barcode: "583", name: "Korean Noodles (140g)", price: 145 },
  { barcode: "584", name: "Thai Rice Noodles (200g)", price: 125 },
  { barcode: "585", name: "Shirataki Noodles (200g)", price: 185 },
  { barcode: "586", name: "Kelp Noodles (340g)", price: 245 },
  { barcode: "587", name: "Zucchini Noodles (200g)", price: 125 },
  { barcode: "588", name: "Couscous (500g)", price: 165 },
  { barcode: "589", name: "Tapioca Pearls (200g)", price: 75 },
  { barcode: "590", name: "Pasta Shells (500g)", price: 98 },
  { barcode: "591", name: "Orzo Pasta (500g)", price: 145 },
  { barcode: "592", name: "Rigatoni Pasta (500g)", price: 105 },
  { barcode: "593", name: "Linguine Pasta (500g)", price: 115 },
  { barcode: "594", name: "Fettuccine Pasta (500g)", price: 125 },
  { barcode: "595", name: "Angel Hair Pasta (500g)", price: 135 },
  { barcode: "596", name: "Ravioli (250g)", price: 185 },
  { barcode: "597", name: "Tortellini (250g)", price: 195 },
  { barcode: "598", name: "Gnocchi (500g)", price: 245 },
  { barcode: "599", name: "Instant Pasta Cup (70g)", price: 45 },
  { barcode: "600", name: "Mac & Cheese Mix (200g)", price: 125 },

  // Personal Care - Bath (601-650)
  { barcode: "601", name: "Lux Soap (125g)", price: 42 },
  { barcode: "602", name: "Dove Soap (100g)", price: 68 },
  { barcode: "603", name: "Pears Soap (125g)", price: 52 },
  { barcode: "604", name: "Lifebuoy Soap (125g)", price: 38 },
  { barcode: "605", name: "Dettol Soap (125g)", price: 48 },
  { barcode: "606", name: "Santoor Soap (125g)", price: 35 },
  { barcode: "607", name: "Cinthol Soap (125g)", price: 42 },
  { barcode: "608", name: "Hamam Soap (125g)", price: 35 },
  { barcode: "609", name: "Medimix Soap (125g)", price: 48 },
  { barcode: "610", name: "Mysore Sandal Soap (125g)", price: 55 },
  { barcode: "611", name: "Johnson's Baby Soap (125g)", price: 52 },
  { barcode: "612", name: "Fiama Soap (125g)", price: 62 },
  { barcode: "613", name: "Nivea Soap (125g)", price: 72 },
  { barcode: "614", name: "Palmolive Soap (125g)", price: 45 },
  { barcode: "615", name: "Dove Body Wash (250ml)", price: 265 },
  { barcode: "616", name: "Nivea Body Wash (250ml)", price: 245 },
  { barcode: "617", name: "Dettol Body Wash (250ml)", price: 225 },
  { barcode: "618", name: "Fiama Body Wash (250ml)", price: 285 },
  { barcode: "619", name: "Biotique Body Wash (200ml)", price: 265 },
  { barcode: "620", name: "Himalaya Body Wash (200ml)", price: 185 },
  { barcode: "621", name: "Pantene Shampoo (340ml)", price: 265 },
  { barcode: "622", name: "Head & Shoulders (340ml)", price: 385 },
  { barcode: "623", name: "Dove Shampoo (340ml)", price: 325 },
  { barcode: "624", name: "Sunsilk Shampoo (340ml)", price: 245 },
  { barcode: "625", name: "Clinic Plus Shampoo (340ml)", price: 185 },
  { barcode: "626", name: "Tresemme Shampoo (340ml)", price: 485 },
  { barcode: "627", name: "L'Oreal Shampoo (340ml)", price: 565 },
  { barcode: "628", name: "Garnier Shampoo (340ml)", price: 285 },
  { barcode: "629", name: "Herbal Essences (340ml)", price: 445 },
  { barcode: "630", name: "Himalaya Shampoo (200ml)", price: 165 },
  { barcode: "631", name: "Pantene Conditioner (180ml)", price: 285 },
  { barcode: "632", name: "Dove Conditioner (180ml)", price: 345 },
  { barcode: "633", name: "Tresemme Conditioner (190ml)", price: 425 },
  { barcode: "634", name: "Hair Oil (200ml)", price: 145 },
  { barcode: "635", name: "Parachute Coconut Oil (200ml)", price: 125 },
  { barcode: "636", name: "Bajaj Almond Oil (200ml)", price: 165 },
  { barcode: "637", name: "Dabur Amla Oil (200ml)", price: 145 },
  { barcode: "638", name: "Vatika Hair Oil (200ml)", price: 135 },
  { barcode: "639", name: "Indulekha Oil (100ml)", price: 385 },
  { barcode: "640", name: "Kesh King Oil (100ml)", price: 285 },
  { barcode: "641", name: "Hair Serum (50ml)", price: 325 },
  { barcode: "642", name: "Hair Mask (200g)", price: 445 },
  { barcode: "643", name: "Hair Gel (200ml)", price: 165 },
  { barcode: "644", name: "Hair Wax (50g)", price: 185 },
  { barcode: "645", name: "Hair Spray (150ml)", price: 285 },
  { barcode: "646", name: "Hair Color (60ml)", price: 125 },
  { barcode: "647", name: "Henna Powder (100g)", price: 68 },
  { barcode: "648", name: "Hair Cream (100ml)", price: 145 },
  { barcode: "649", name: "Anti-Dandruff Shampoo (200ml)", price: 285 },
  { barcode: "650", name: "Hair Growth Oil (100ml)", price: 365 },

  // Personal Care - Oral (651-700)
  { barcode: "651", name: "Colgate Toothpaste (200g)", price: 125 },
  { barcode: "652", name: "Pepsodent Toothpaste (200g)", price: 110 },
  { barcode: "653", name: "Close Up Toothpaste (150g)", price: 95 },
  { barcode: "654", name: "Sensodyne Toothpaste (100g)", price: 185 },
  { barcode: "655", name: "Oral-B Toothpaste (150g)", price: 165 },
  { barcode: "656", name: "Colgate MaxFresh (150g)", price: 135 },
  { barcode: "657", name: "Vicco Vajradanti (200g)", price: 85 },
  { barcode: "658", name: "Dabur Red Paste (200g)", price: 95 },
  { barcode: "659", name: "Himalaya Toothpaste (150g)", price: 105 },
  { barcode: "660", name: "Patanjali Dant Kanti (200g)", price: 68 },
  { barcode: "661", name: "Colgate Toothbrush", price: 45 },
  { barcode: "662", name: "Oral-B Toothbrush", price: 75 },
  { barcode: "663", name: "Pepsodent Toothbrush", price: 38 },
  { barcode: "664", name: "Colgate 360 Toothbrush", price: 85 },
  { barcode: "665", name: "Sensodyne Toothbrush", price: 95 },
  { barcode: "666", name: "Listerine Mouthwash (250ml)", price: 185 },
  { barcode: "667", name: "Colgate Mouthwash (250ml)", price: 165 },
  { barcode: "668", name: "Oral-B Mouthwash (250ml)", price: 175 },
  { barcode: "669", name: "Himalaya Mouthwash (200ml)", price: 125 },
  { barcode: "670", name: "Dental Floss", price: 125 },
  { barcode: "671", name: "Tongue Cleaner", price: 35 },
  { barcode: "672", name: "Mouthwash Travel Pack (50ml)", price: 45 },
  { barcode: "673", name: "Teeth Whitening Strips (14pcs)", price: 865 },
  { barcode: "674", name: "Denture Cleaner (30tabs)", price: 165 },
  { barcode: "675", name: "Tooth Powder (100g)", price: 55 },
  { barcode: "676", name: "Breath Freshener Spray (15ml)", price: 85 },
  { barcode: "677", name: "Charcoal Toothpaste (100g)", price: 145 },
  { barcode: "678", name: "Kids Toothpaste (80g)", price: 75 },
  { barcode: "679", name: "Kids Toothbrush", price: 42 },
  { barcode: "680", name: "Electric Toothbrush", price: 1265 },
  { barcode: "681", name: "Interdental Brushes (10pcs)", price: 185 },
  { barcode: "682", name: "Whitening Toothpaste (100g)", price: 225 },
  { barcode: "683", name: "Gum Care Toothpaste (150g)", price: 165 },
  { barcode: "684", name: "Sensitive Toothpaste (100g)", price: 195 },
  { barcode: "685", name: "Herbal Toothpaste (150g)", price: 95 },
  { barcode: "686", name: "Fluoride Toothpaste (150g)", price: 115 },
  { barcode: "687", name: "Mint Toothpaste (150g)", price: 105 },
  { barcode: "688", name: "Gel Toothpaste (150g)", price: 125 },
  { barcode: "689", name: "Ayurvedic Toothpaste (150g)", price: 85 },
  { barcode: "690", name: "Neem Toothpaste (150g)", price: 78 },
  { barcode: "691", name: "Clove Toothpaste (150g)", price: 82 },
  { barcode: "692", name: "Miswak Toothpaste (150g)", price: 75 },
  { barcode: "693", name: "Salt Toothpaste (150g)", price: 68 },
  { barcode: "694", name: "Baking Soda Toothpaste (150g)", price: 95 },
  { barcode: "695", name: "Activated Charcoal Powder (50g)", price: 165 },
  { barcode: "696", name: "Mouthwash Tablets (60tabs)", price: 245 },
  { barcode: "697", name: "Travel Toothbrush", price: 55 },
  { barcode: "698", name: "Toothbrush Holder", price: 85 },
  { barcode: "699", name: "Toothpaste Dispenser", price: 145 },
  { barcode: "700", name: "Dental Care Kit", price: 385 },

  // Personal Care - Skincare (701-750)
  { barcode: "701", name: "Nivea Cream (200ml)", price: 265 },
  { barcode: "702", name: "Ponds Cream (200ml)", price: 245 },
  { barcode: "703", name: "Vaseline Lotion (400ml)", price: 285 },
  { barcode: "704", name: "Dove Lotion (400ml)", price: 325 },
  { barcode: "705", name: "Lakme Face Cream (60g)", price: 285 },
  { barcode: "706", name: "Olay Cream (50g)", price: 565 },
  { barcode: "707", name: "Garnier Face Wash (100g)", price: 165 },
  { barcode: "708", name: "Clean & Clear (100ml)", price: 185 },
  { barcode: "709", name: "Himalaya Face Wash (100ml)", price: 125 },
  { barcode: "710", name: "Biotique Face Wash (100ml)", price: 145 },
  { barcode: "711", name: "Neutrogena Face Wash (100ml)", price: 385 },
  { barcode: "712", name: "Cetaphil Cleanser (125ml)", price: 485 },
  { barcode: "713", name: "Face Scrub (100g)", price: 165 },
  { barcode: "714", name: "Face Mask (100g)", price: 285 },
  { barcode: "715", name: "Sheet Mask (1pc)", price: 65 },
  { barcode: "716", name: "Night Cream (50g)", price: 385 },
  { barcode: "717", name: "Day Cream (50g)", price: 345 },
  { barcode: "718", name: "Under Eye Cream (15ml)", price: 445 },
  { barcode: "719", name: "Face Serum (30ml)", price: 565 },
  { barcode: "720", name: "Vitamin C Serum (30ml)", price: 685 },
  { barcode: "721", name: "Hyaluronic Acid Serum (30ml)", price: 765 },
  { barcode: "722", name: "Retinol Serum (30ml)", price: 865 },
  { barcode: "723", name: "Niacinamide Serum (30ml)", price: 585 },
  { barcode: "724", name: "Face Toner (200ml)", price: 285 },
  { barcode: "725", name: "Micellar Water (400ml)", price: 385 },
  { barcode: "726", name: "Rose Water (200ml)", price: 95 },
  { barcode: "727", name: "Glycerin (200ml)", price: 68 },
  { barcode: "728", name: "Aloe Vera Gel (150ml)", price: 125 },
  { barcode: "729", name: "Tea Tree Oil (30ml)", price: 285 },
  { barcode: "730", name: "Jojoba Oil (30ml)", price: 385 },
  { barcode: "731", name: "Argan Oil (30ml)", price: 485 },
  { barcode: "732", name: "Rosehip Oil (30ml)", price: 565 },
  { barcode: "733", name: "Sunscreen SPF 50 (100ml)", price: 485 },
  { barcode: "734", name: "Sunscreen SPF 30 (100ml)", price: 385 },
  { barcode: "735", name: "BB Cream (40g)", price: 325 },
  { barcode: "736", name: "CC Cream (40g)", price: 365 },
  { barcode: "737", name: "Foundation (30ml)", price: 565 },
  { barcode: "738", name: "Concealer (10ml)", price: 385 },
  { barcode: "739", name: "Compact Powder (9g)", price: 285 },
  { barcode: "740", name: "Face Powder (40g)", price: 385 },
  { barcode: "741", name: "Blush (5g)", price: 325 },
  { barcode: "742", name: "Highlighter (5g)", price: 445 },
  { barcode: "743", name: "Bronzer (5g)", price: 465 },
  { barcode: "744", name: "Face Primer (30ml)", price: 485 },
  { barcode: "745", name: "Setting Spray (100ml)", price: 565 },
  { barcode: "746", name: "Makeup Remover (200ml)", price: 285 },
  { barcode: "747", name: "Cleansing Oil (150ml)", price: 485 },
  { barcode: "748", name: "Cleansing Balm (100g)", price: 565 },
  { barcode: "749", name: "Exfoliator (100ml)", price: 385 },
  { barcode: "750", name: "Peel Off Mask (100ml)", price: 245 },

  // Personal Care - Men's Grooming (751-800)
  { barcode: "751", name: "Gillette Razor", price: 285 },
  { barcode: "752", name: "Gillette Blades (5pcs)", price: 165 },
  { barcode: "753", name: "Gillette Shaving Foam (200g)", price: 165 },
  { barcode: "754", name: "Old Spice Deodorant (150ml)", price: 245 },
  { barcode: "755", name: "Axe Deodorant (150ml)", price: 225 },
  { barcode: "756", name: "Set Wet Gel (100ml)", price: 125 },
  { barcode: "757", name: "Brylcreem Hair Cream (140ml)", price: 145 },
  { barcode: "758", name: "Nivea Men Face Wash (100g)", price: 185 },
  { barcode: "759", name: "Garnier Men Face Wash (100g)", price: 165 },
  { barcode: "760", name: "Beardo Beard Oil (30ml)", price: 385 },
  { barcode: "761", name: "Ustraa Beard Oil (35ml)", price: 445 },
  { barcode: "762", name: "Bombay Shaving Co Cream (125g)", price: 285 },
  { barcode: "763", name: "Philips Trimmer", price: 1865 },
  { barcode: "764", name: "Aftershave Lotion (100ml)", price: 285 },
  { barcode: "765", name: "Alum Stone (75g)", price: 45 },
  { barcode: "766", name: "Shaving Brush", price: 185 },
  { barcode: "767", name: "Pre-Shave Oil (30ml)", price: 385 },
  { barcode: "768", name: "Beard Wash (100ml)", price: 285 },
  { barcode: "769", name: "Beard Balm (50g)", price: 485 },
  { barcode: "770", name: "Beard Wax (50g)", price: 365 },
  { barcode: "771", name: "Beard Comb", price: 145 },
  { barcode: "772", name: "Beard Brush", price: 285 },
  { barcode: "773", name: "Mustache Wax (30g)", price: 245 },
  { barcode: "774", name: "Hair Removal Cream Men (60g)", price: 165 },
  { barcode: "775", name: "Fairness Cream Men (50g)", price: 185 },
  { barcode: "776", name: "Anti-Aging Cream Men (50g)", price: 485 },
  { barcode: "777", name: "Charcoal Face Wash Men (100g)", price: 225 },
  { barcode: "778", name: "Scrub Men (100g)", price: 245 },
  { barcode: "779", name: "Face Mask Men (100g)", price: 285 },
  { barcode: "780", name: "Body Spray Men (200ml)", price: 285 },
  { barcode: "781", name: "Perfume Men (100ml)", price: 865 },
  { barcode: "782", name: "Cologne Men (100ml)", price: 1265 },
  { barcode: "783", name: "Shower Gel Men (250ml)", price: 325 },
  { barcode: "784", name: "Body Lotion Men (400ml)", price: 385 },
  { barcode: "785", name: "Talcum Powder Men (200g)", price: 165 },
  { barcode: "786", name: "Face Moisturizer Men (75ml)", price: 385 },
  { barcode: "787", name: "Lip Balm Men (4.5g)", price: 95 },
  { barcode: "788", name: "Hand Cream Men (75ml)", price: 185 },
  { barcode: "789", name: "Sunscreen Men (100ml)", price: 485 },
  { barcode: "790", name: "Hair Styling Cream (100g)", price: 245 },
  { barcode: "791", name: "Hair Clay (80g)", price: 385 },
  { barcode: "792", name: "Hair Pomade (100g)", price: 365 },
  { barcode: "793", name: "Grooming Kit", price: 1865 },
  { barcode: "794", name: "Nail Cutter", price: 65 },
  { barcode: "795", name: "Tweezers", price: 85 },
  { barcode: "796", name: "Ear & Nose Trimmer", price: 865 },
  { barcode: "797", name: "Body Trimmer", price: 2865 },
  { barcode: "798", name: "Shaving Kit", price: 1265 },
  { barcode: "799", name: "Travel Grooming Set", price: 865 },
  { barcode: "800", name: "Cologne Gift Set", price: 2865 },

  // Household Cleaning (801-850)
  { barcode: "801", name: "Vim Dishwash Bar (200g)", price: 25 },
  { barcode: "802", name: "Vim Dishwash Gel (500ml)", price: 95 },
  { barcode: "803", name: "Pril Dishwash (500ml)", price: 105 },
  { barcode: "804", name: "Exo Dishwash Bar (130g)", price: 18 },
  { barcode: "805", name: "Scotch Brite Scrub Pad (3pcs)", price: 75 },
  { barcode: "806", name: "Steel Scrubber (3pcs)", price: 35 },
  { barcode: "807", name: "Dishwash Sponge (2pcs)", price: 48 },
  { barcode: "808", name: "Harpic Toilet Cleaner (1L)", price: 165 },
  { barcode: "809", name: "Domex Toilet Cleaner (1L)", price: 155 },
  { barcode: "810", name: "Lizol Floor Cleaner (975ml)", price: 185 },
  { barcode: "811", name: "Colin Glass Cleaner (500ml)", price: 145 },
  { barcode: "812", name: "Vim Floor Cleaner (1L)", price: 165 },
  { barcode: "813", name: "Dettol Floor Cleaner (975ml)", price: 195 },
  { barcode: "814", name: "Savlon Floor Cleaner (1L)", price: 175 },
  { barcode: "815", name: "Phenyl (1L)", price: 85 },
  { barcode: "816", name: "Naphthalene Balls (200g)", price: 55 },
  { barcode: "817", name: "Air Freshener (250ml)", price: 165 },
  { barcode: "818", name: "Odonil Air Freshener (75g)", price: 85 },
  { barcode: "819", name: "Ambi Pur (275ml)", price: 285 },
  { barcode: "820", name: "Room Freshener Gel (75g)", price: 95 },
  { barcode: "821", name: "Mosquito Coil (10pcs)", price: 55 },
  { barcode: "822", name: "Good Knight Refill (45ml)", price: 125 },
  { barcode: "823", name: "All Out Refill (45ml)", price: 135 },
  { barcode: "824", name: "Mortein Spray (400ml)", price: 245 },
  { barcode: "825", name: "Hit Spray (400ml)", price: 235 },
  { barcode: "826", name: "Mosquito Bat", price: 285 },
  { barcode: "827", name: "Cockroach Killer (200ml)", price: 165 },
  { barcode: "828", name: "Rat Poison (50g)", price: 85 },
  { barcode: "829", name: "Ant Killer (50g)", price: 68 },
  { barcode: "830", name: "Baygon Spray (400ml)", price: 265 },
  { barcode: "831", name: "Surf Excel Detergent (1kg)", price: 185 },
  { barcode: "832", name: "Ariel Detergent (1kg)", price: 195 },
  { barcode: "833", name: "Tide Detergent (1kg)", price: 175 },
  { barcode: "834", name: "Wheel Detergent (1kg)", price: 85 },
  { barcode: "835", name: "Ghadi Detergent (1kg)", price: 68 },
  { barcode: "836", name: "Rin Detergent Bar (250g)", price: 35 },
  { barcode: "837", name: "Ujala Supreme (500ml)", price: 75 },
  { barcode: "838", name: "Comfort Fabric Softener (860ml)", price: 245 },
  { barcode: "839", name: "Vanish Stain Remover (400g)", price: 265 },
  { barcode: "840", name: "Bleach (500ml)", price: 85 },
  { barcode: "841", name: "Washing Soap (200g)", price: 28 },
  { barcode: "842", name: "Hand Wash Liquid (200ml)", price: 95 },
  { barcode: "843", name: "Sanitizer (200ml)", price: 85 },
  { barcode: "844", name: "Disinfectant Spray (300ml)", price: 245 },
  { barcode: "845", name: "Broom", price: 85 },
  { barcode: "846", name: "Mop", price: 165 },
  { barcode: "847", name: "Bucket (15L)", price: 185 },
  { barcode: "848", name: "Dustpan", price: 55 },
  { barcode: "849", name: "Wiper", price: 125 },
  { barcode: "850", name: "Cleaning Cloth (5pcs)", price: 75 },

  // Baby Care (851-900)
  { barcode: "851", name: "Pampers Diapers (40pcs)", price: 865 },
  { barcode: "852", name: "Huggies Diapers (40pcs)", price: 895 },
  { barcode: "853", name: "MamyPoko Pants (40pcs)", price: 765 },
  { barcode: "854", name: "Baby Wipes (80pcs)", price: 185 },
  { barcode: "855", name: "Johnson's Baby Oil (200ml)", price: 185 },
  { barcode: "856", name: "Johnson's Baby Powder (200g)", price: 165 },
  { barcode: "857", name: "Johnson's Baby Shampoo (200ml)", price: 175 },
  { barcode: "858", name: "Johnson's Baby Soap (75g)", price: 48 },
  { barcode: "859", name: "Johnson's Baby Lotion (200ml)", price: 185 },
  { barcode: "860", name: "Baby Cream (100g)", price: 125 },
  { barcode: "861", name: "Diaper Rash Cream (50g)", price: 165 },
  { barcode: "862", name: "Baby Massage Oil (200ml)", price: 165 },
  { barcode: "863", name: "Baby Hair Oil (200ml)", price: 145 },
  { barcode: "864", name: "Baby Toothpaste (50g)", price: 85 },
  { barcode: "865", name: "Baby Toothbrush", price: 55 },
  { barcode: "866", name: "Baby Feeding Bottle (125ml)", price: 165 },
  { barcode: "867", name: "Baby Sipper (200ml)", price: 245 },
  { barcode: "868", name: "Baby Bowl Set", price: 285 },
  { barcode: "869", name: "Baby Spoon Set (3pcs)", price: 125 },
  { barcode: "870", name: "Bottle Nipples (2pcs)", price: 95 },
  { barcode: "871", name: "Pacifier (2pcs)", price: 145 },
  { barcode: "872", name: "Teether", price: 165 },
  { barcode: "873", name: "Baby Wash (200ml)", price: 185 },
  { barcode: "874", name: "Baby Shampoo (400ml)", price: 285 },
  { barcode: "875", name: "Baby Conditioner (200ml)", price: 245 },
  { barcode: "876", name: "Gripe Water (100ml)", price: 95 },
  { barcode: "877", name: "Cerelac (300g)", price: 265 },
  { barcode: "878", name: "Baby Food (125g)", price: 85 },
  { barcode: "879", name: "Baby Biscuits (150g)", price: 95 },
  { barcode: "880", name: "Baby Snacks (50g)", price: 65 },
  { barcode: "881", name: "Formula Milk (400g)", price: 485 },
  { barcode: "882", name: "Lactogen (400g)", price: 465 },
  { barcode: "883", name: "Nan Pro (400g)", price: 565 },
  { barcode: "884", name: "Similac (400g)", price: 685 },
  { barcode: "885", name: "Baby Detergent (500g)", price: 165 },
  { barcode: "886", name: "Baby Fabric Softener (500ml)", price: 185 },
  { barcode: "887", name: "Baby Laundry Soap (200g)", price: 85 },
  { barcode: "888", name: "Cotton Buds (100pcs)", price: 55 },
  { barcode: "889", name: "Baby Cotton Balls (100g)", price: 65 },
  { barcode: "890", name: "Baby Towel", price: 285 },
  { barcode: "891", name: "Baby Napkins (10pcs)", price: 185 },
  { barcode: "892", name: "Baby Blanket", price: 565 },
  { barcode: "893", name: "Baby Bedsheet", price: 385 },
  { barcode: "894", name: "Baby Pillow", price: 245 },
  { barcode: "895", name: "Baby Mosquito Net", price: 485 },
  { barcode: "896", name: "Baby Nail Cutter", price: 85 },
  { barcode: "897", name: "Baby Thermometer", price: 265 },
  { barcode: "898", name: "Baby Grooming Set", price: 485 },
  { barcode: "899", name: "Baby Bath Tub", price: 865 },
  { barcode: "900", name: "Baby Care Kit", price: 1265 },

  // Stationery & Office (901-950)
  { barcode: "901", name: "Classmate Notebook (172 pages)", price: 55 },
  { barcode: "902", name: "Long Notebook (200 pages)", price: 65 },
  { barcode: "903", name: "Single Line Notebook (100 pages)", price: 35 },
  { barcode: "904", name: "Four Line Notebook (100 pages)", price: 38 },
  { barcode: "905", name: "Drawing Book (40 pages)", price: 45 },
  { barcode: "906", name: "A4 Sheet (100 sheets)", price: 285 },
  { barcode: "907", name: "Project File", price: 45 },
  { barcode: "908", name: "Stick File (10pcs)", price: 125 },
  { barcode: "909", name: "Spring File", price: 55 },
  { barcode: "910", name: "Box File", price: 85 },
  { barcode: "911", name: "Cello Pen Blue (10pcs)", price: 50 },
  { barcode: "912", name: "Cello Pen Black (10pcs)", price: 50 },
  { barcode: "913", name: "Reynolds Pen (5pcs)", price: 50 },
  { barcode: "914", name: "Parker Pen", price: 285 },
  { barcode: "915", name: "Fountain Pen", price: 125 },
  { barcode: "916", name: "Gel Pen (10pcs)", price: 95 },
  { barcode: "917", name: "Marker Pen (10pcs)", price: 165 },
  { barcode: "918", name: "Highlighter (4pcs)", price: 85 },
  { barcode: "919", name: "Whiteboard Marker (4pcs)", price: 125 },
  { barcode: "920", name: "Permanent Marker (2pcs)", price: 75 },
  { barcode: "921", name: "Pencil (10pcs)", price: 35 },
  { barcode: "922", name: "Mechanical Pencil", price: 45 },
  { barcode: "923", name: "Color Pencils (12 colors)", price: 95 },
  { barcode: "924", name: "Sketch Pens (12 colors)", price: 125 },
  { barcode: "925", name: "Crayons (24 colors)", price: 85 },
  { barcode: "926", name: "Oil Pastels (25 colors)", price: 145 },
  { barcode: "927", name: "Water Colors (12 colors)", price: 125 },
  { barcode: "928", name: "Acrylic Colors (12 tubes)", price: 385 },
  { barcode: "929", name: "Paint Brushes Set (6pcs)", price: 165 },
  { barcode: "930", name: "Eraser (5pcs)", price: 25 },
  { barcode: "931", name: "Sharpener (5pcs)", price: 20 },
  { barcode: "932", name: "Geometry Box", price: 85 },
  { barcode: "933", name: "Compass", price: 45 },
  { barcode: "934", name: "Ruler 30cm", price: 25 },
  { barcode: "935", name: "Protractor", price: 20 },
  { barcode: "936", name: "Calculator", price: 185 },
  { barcode: "937", name: "Scientific Calculator", price: 485 },
  { barcode: "938", name: "Stapler", price: 85 },
  { barcode: "939", name: "Stapler Pins (1000pcs)", price: 25 },
  { barcode: "940", name: "Paper Clips (100pcs)", price: 35 },
  { barcode: "941", name: "Binder Clips (12pcs)", price: 45 },
  { barcode: "942", name: "Push Pins (50pcs)", price: 38 },
  { barcode: "943", name: "Tape Dispenser", price: 125 },
  { barcode: "944", name: "Cello Tape", price: 35 },
  { barcode: "945", name: "Glue Stick (15g)", price: 28 },
  { barcode: "946", name: "Fevicol (100ml)", price: 45 },
  { barcode: "947", name: "Scissors", price: 55 },
  { barcode: "948", name: "Paper Cutter", price: 165 },
  { barcode: "949", name: "Punch Machine", price: 285 },
  { barcode: "950", name: "Stationery Set", price: 485 },

  // Kitchen Items (951-1000)
  { barcode: "951", name: "Aluminium Foil (9m)", price: 85 },
  { barcode: "952", name: "Cling Film (30m)", price: 125 },
  { barcode: "953", name: "Baking Paper (10m)", price: 165 },
  { barcode: "954", name: "Tissue Paper (200 pulls)", price: 95 },
  { barcode: "955", name: "Kitchen Towel (2 rolls)", price: 125 },
  { barcode: "956", name: "Dustbin Bags Small (30pcs)", price: 85 },
  { barcode: "957", name: "Dustbin Bags Large (30pcs)", price: 125 },
  { barcode: "958", name: "Ziplock Bags (25pcs)", price: 95 },
  { barcode: "959", name: "Sandwich Bags (50pcs)", price: 65 },
  { barcode: "960", name: "Garbage Bags (30pcs)", price: 145 },
  { barcode: "961", name: "Matchbox (10pcs)", price: 10 },
  { barcode: "962", name: "Lighter", price: 15 },
  { barcode: "963", name: "Candles (10pcs)", price: 55 },
  { barcode: "964", name: "Toothpick (200pcs)", price: 25 },
  { barcode: "965", name: "Paper Plates (25pcs)", price: 65 },
  { barcode: "966", name: "Paper Cups (50pcs)", price: 85 },
  { barcode: "967", name: "Plastic Spoons (50pcs)", price: 45 },
  { barcode: "968", name: "Plastic Forks (50pcs)", price: 45 },
  { barcode: "969", name: "Straws (100pcs)", price: 35 },
  { barcode: "970", name: "Paper Napkins (100pcs)", price: 55 },
  { barcode: "971", name: "Steel Spoon (6pcs)", price: 185 },
  { barcode: "972", name: "Steel Fork (6pcs)", price: 185 },
  { barcode: "973", name: "Steel Plates (6pcs)", price: 485 },
  { barcode: "974", name: "Steel Bowls (6pcs)", price: 385 },
  { barcode: "975", name: "Steel Glass (6pcs)", price: 285 },
  { barcode: "976", name: "Plastic Container Set (3pcs)", price: 185 },
  { barcode: "977", name: "Glass Container Set (3pcs)", price: 385 },
  { barcode: "978", name: "Lunch Box", price: 165 },
  { barcode: "979", name: "Water Bottle (1L)", price: 145 },
  { barcode: "980", name: "Steel Water Bottle (1L)", price: 285 },
  { barcode: "981", name: "Thermos Flask (500ml)", price: 485 },
  { barcode: "982", name: "Coffee Mug", price: 85 },
  { barcode: "983", name: "Tea Cups (6pcs)", price: 265 },
  { barcode: "984", name: "Dinner Set (21pcs)", price: 1865 },
  { barcode: "985", name: "Kitchen Knife Set (3pcs)", price: 385 },
  { barcode: "986", name: "Chopping Board", price: 185 },
  { barcode: "987", name: "Grater", price: 85 },
  { barcode: "988", name: "Peeler", price: 45 },
  { barcode: "989", name: "Can Opener", price: 65 },
  { barcode: "990", name: "Bottle Opener", price: 35 },
  { barcode: "991", name: "Masher", price: 95 },
  { barcode: "992", name: "Ladle", price: 65 },
  { barcode: "993", name: "Spatula", price: 55 },
  { barcode: "994", name: "Tongs", price: 85 },
  { barcode: "995", name: "Measuring Spoons Set", price: 125 },
  { barcode: "996", name: "Measuring Cups Set", price: 165 },
  { barcode: "997", name: "Strainer", price: 95 },
  { barcode: "998", name: "Colander", price: 145 },
  { barcode: "999", name: "Mixing Bowl Set (3pcs)", price: 385 },
  { barcode: "1000", name: "Kitchen Storage Set (5pcs)", price: 565 },
];

export default function CheckoutSystem() {
  const [barcodeInput, setBarcodeInput] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showPayment, setShowPayment] = useState(false);

  const addToCart = (barcode: string) => {
    const product = PRODUCTS.find((p) => p.barcode === barcode);
    
    if (!product) {
      toast.error("Product not found", {
        description: `No product with barcode ${barcode}`
      });
      return;
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.barcode === barcode);
      if (existing) {
        toast.success("Quantity updated", {
          description: `${product.name} x${existing.quantity + 1}`
        });
        return prev.map((item) =>
          item.barcode === barcode
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      toast.success("Added to cart", {
        description: product.name
      });
      return [...prev, { ...product, quantity: 1 }];
    });
    setBarcodeInput("");
  };

  const removeFromCart = (barcode: string) => {
    const item = cart.find((i) => i.barcode === barcode);
    setCart((prev) => prev.filter((item) => item.barcode !== barcode));
    toast.info("Removed from cart", {
      description: item?.name
    });
  };

  const updateQuantity = (barcode: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.barcode === barcode
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleBarcodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (barcodeInput.trim()) {
      addToCart(barcodeInput.trim());
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
                <ShoppingCart className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">CARTX</h1>
                <p className="text-xs text-muted-foreground">Professional Checkout System</p>
              </div>
            </div>
            <Badge variant="secondary" className="text-sm">
              <ShoppingCart className="mr-1 h-3 w-3" />
              {cart.reduce((sum, item) => sum + item.quantity, 0)} items
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Section - Products & Barcode Scanner */}
          <div className="lg:col-span-2 space-y-6">
            {/* Barcode Scanner */}
            <Card className="p-6 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <Scan className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-semibold">Scan Product</h2>
              </div>
              <form onSubmit={handleBarcodeSubmit} className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Enter barcode number (1-1000)"
                  value={barcodeInput}
                  onChange={(e) => setBarcodeInput(e.target.value)}
                  className="flex-1"
                  autoFocus
                />
                <Button type="submit" className="bg-gradient-to-r from-primary to-accent">
                  Add
                </Button>
              </form>
            </Card>

            {/* Product Grid */}
            <div>
              <h2 className="text-lg font-semibold mb-4">Available Products</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {PRODUCTS.map((product) => (
                  <Card
                    key={product.barcode}
                    className="p-4 cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-[1.02]"
                    onClick={() => addToCart(product.barcode)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-xs">
                            #{product.barcode}
                          </Badge>
                        </div>
                        <h3 className="font-medium text-sm mb-1">{product.name}</h3>
                        <p className="text-lg font-bold text-primary">₹{product.price}</p>
                      </div>
                      <Button size="sm" variant="ghost" className="shrink-0">
                        Add
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Right Section - Shopping Cart */}
          <div className="lg:col-span-1">
            <Card className="p-6 shadow-lg sticky top-24">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                Shopping Cart
              </h2>

              {cart.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <ShoppingCart className="h-12 w-12 mx-auto mb-3 opacity-20" />
                  <p>Cart is empty</p>
                  <p className="text-xs mt-1">Scan products to add</p>
                </div>
              ) : (
                <>
                  <div className="space-y-3 mb-4 max-h-[400px] overflow-y-auto">
                    {cart.map((item) => (
                      <div
                        key={item.barcode}
                        className="flex items-start justify-between gap-2 p-3 rounded-lg bg-secondary/50"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{item.name}</p>
                          <p className="text-xs text-muted-foreground">₹{item.price} each</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-6 w-6 p-0"
                              onClick={() => updateQuantity(item.barcode, -1)}
                            >
                              -
                            </Button>
                            <span className="text-sm font-medium w-8 text-center">
                              {item.quantity}
                            </span>
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-6 w-6 p-0"
                              onClick={() => updateQuantity(item.barcode, 1)}
                            >
                              +
                            </Button>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-semibold">₹{item.price * item.quantity}</p>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 w-7 p-0 text-destructive mt-1"
                            onClick={() => removeFromCart(item.barcode)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-4" />

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>₹{totalAmount}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax (0%)</span>
                      <span>₹0</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-primary">₹{totalAmount}</span>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground"
                    size="lg"
                    onClick={() => setShowPayment(true)}
                  >
                    Proceed to Payment
                  </Button>
                </>
              )}
            </Card>
          </div>
        </div>
      </div>

      <PaymentDialog
        open={showPayment}
        onOpenChange={setShowPayment}
        totalAmount={totalAmount}
        onSuccess={() => {
          setCart([]);
          setShowPayment(false);
        }}
      />
    </div>
  );
}
