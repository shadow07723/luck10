import { useState } from "react";
import { motion } from "framer-motion";
import useSound from "use-sound";

const initialImages = [
"🐼","🦁","🐰","🐯","🐵","🐸","🐻","🐶","🐱","🦊",
"🦝","🦄","🐮","🐷","🐔","🐧","🐤","🐺","🦖","🦓",
"🦍","🐘","🦛","🦒","🐪","🐫","🦘","🦥","🦦","🦨"
];

const animalNames = {
"🐼":"पांडा","🦁":"शेर","🐰":"खरगोश","🐯":"बाघ","🐵":"बंदर",
"🐸":"मेंढक","🐻":"भालू","🐶":"कुत्ता","🐱":"बिल्ली","🦊":"लोमड़ी",
"🦝":"रेकून","🦄":"यूनिकॉर्न","🐮":"गाय","🐷":"सूअर","🐔":"मुर्गी",
"🐧":"पेंगुइन","🐤":"चूजा","🐺":"भेड़िया","🦖":"डायनासोर","🦓":"ज़ेब्रा",
"🦍":"गोरिल्ला","🐘":"हाथी","🦛":"दरियाई घोड़ा","🦒":"जिराफ",
"🐪":"ऊंट","🐫":"दो कूबड़ वाला ऊंट","🦘":"कंगारू","🦥":"स्लॉथ",
"🦦":"ऊदबिलाव","🦨":"स्कंक"
};

const colors=[
"bg-red-400","bg-blue-400","bg-yellow-400","bg-purple-400",
"bg-pink-400","bg-green-400","bg-orange-400","bg-teal-400"
];

export default function Game(){

const [images,setImages]=useState(
initialImages.map((emoji)=>({emoji,count:0,color:null}))
);

const [points,setPoints]=useState(0);
const [winner,setWinner]=useState(null);
const [showPopup,setShowPopup]=useState(false);
const [pointsWon,setPointsWon]=useState(0);

const [winSound]=useSound(
"https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg"
);

const selectEmoji=(emoji)=>{

const randomColor=
colors[Math.floor(Math.random()*colors.length)];

setImages((prev)=>
prev.map((img)=>
img.emoji===emoji
?{...img,count:img.count+1,color:randomColor}
:img
)
);

};

const decreaseCount=(emoji)=>{

setImages((prev)=>
prev.map((img)=>
img.emoji===emoji && img.count>0
?{...img,count:img.count-1}
:img
)
);

};

const playGame=()=>{

const rand=
images[Math.floor(Math.random()*images.length)];

setWinner(rand);

const winPoints=100*rand.count;

setPointsWon(winPoints);

setPoints(points+winPoints);

setShowPopup(true);

winSound();

};

const resetGame=()=>{

setPoints(0);
setWinner(null);
setPointsWon(0);

setImages(
initialImages.map((emoji)=>({
emoji,
count:0,
color:null
}))
);

};

return(

<div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 py-6">

<h1 className="text-3xl font-bold mb-4">
Points: {points}
</h1>

<div className="grid grid-cols-6 gap-3 mb-6 w-full max-w-3xl">

{images.map((img,i)=>(

<motion.div
key={i}
whileHover={{scale:1.1}}
onClick={()=>selectEmoji(img.emoji)}
className={`flex flex-col items-center cursor-pointer p-3 rounded-2xl shadow-lg ${
img.color?img.color:"bg-white"
}`}
>

<span className="text-sm font-semibold">
{animalNames[img.emoji]}
</span>

<span className="text-4xl">
{img.emoji}
</span>

<div className="flex items-center gap-2">

<button
onClick={(e)=>{
e.stopPropagation();
decreaseCount(img.emoji);
}}
className="px-2 py-1 bg-red-500 text-white rounded"
>
-
</button>

<span className="font-bold">
{img.count}
</span>

</div>

</motion.div>

))}

</div>

<motion.button
whileTap={{scale:0.9}}
onClick={playGame}
className="px-6 py-3 bg-blue-500 text-white rounded-2xl shadow-xl"
>
Play
</motion.button>

<button
onClick={resetGame}
className="mt-4 px-4 py-2 bg-red-500 text-white rounded-xl"
>
Reset
</button>

{/* RESULT POPUP */}

{showPopup &&(

<div className="fixed inset-0 bg-black/50 flex items-center justify-center">

<div className="bg-white p-6 rounded-2xl w-[350px] max-h-[500px] overflow-auto">

<h2 className="text-2xl font-bold text-center mb-4">
Game Result
</h2>

{winner &&(

<div className="text-center mb-4">

<div className="text-6xl">
{winner.emoji}
</div>

<p className="font-bold text-lg">
Winner: {animalNames[winner.emoji]}
</p>

<p>
Selected: {winner.count} times
</p>

<p className="text-green-600 font-bold">
Points Won: {pointsWon}
</p>

</div>

)}

<h3 className="font-bold mb-2">
Full Result
</h3>

<ul className="space-y-1">

{images.map((img,i)=>(

<li
key={i}
className="flex justify-between border-b py-1"
>

<span>
{img.emoji} {animalNames[img.emoji]}
</span>

<span>
{img.count}
</span>

</li>

))}

</ul>

<button
onClick={()=>setShowPopup(false)}
className="mt-4 w-full py-2 bg-blue-500 text-white rounded"
>
Close
</button>

</div>

</div>

)}

</div>

);

}