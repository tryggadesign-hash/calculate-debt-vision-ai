import React from 'react'

function Footer 
() {
  return (
 <footer className="bg-[#251127] text-white py-12">
 <div className="container mx-auto px-6">
   <div className="grid md:grid-cols-4 gap-8">
     <div>
       <div className="flex items-center space-x-2 mb-4">
         <div className="h-8 w-8 rounded-full bg-gradient-to-r from-[#5b0567] to-[#b57676] flex items-center justify-center">
           <span className="text-white font-bold">R</span>
         </div>
         <span className="text-xl font-bold">RoGo</span>
       </div>
       <p className="text-gray-400">Helping you manage all your debts and collection demands in one secure place.</p>
     </div>
     
     <div>
       <h3 className="font-semibold mb-4">Features</h3>
       <ul className="space-y-2 text-gray-400">
         <li><a href="#" className="hover:text-white">Debt Overview</a></li>
         <li><a href="#" className="hover:text-white">AI Assistant</a></li>
         <li><a href="#" className="hover:text-white">Payment Options</a></li>
         <li><a href="#" className="hover:text-white">Reminders</a></li>
       </ul>
     </div>
     
     <div>
       <h3 className="font-semibold mb-4">Company</h3>
       <ul className="space-y-2 text-gray-400">
         <li><a href="#" className="hover:text-white">About Us</a></li>
         <li><a href="#" className="hover:text-white">Contact</a></li>
         <li><a href="#" className="hover:text-white">Careers</a></li>
         <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
       </ul>
     </div>
     
     <div>
       <h3 className="font-semibold mb-4">Connect</h3>
       <ul className="space-y-2 text-gray-400">
         <li><a href="#" className="hover:text-white">Twitter</a></li>
         <li><a href="#" className="hover:text-white">Facebook</a></li>
         <li><a href="#" className="hover:text-white">LinkedIn</a></li>
         <li><a href="#" className="hover:text-white">Instagram</a></li>
       </ul>
     </div>
   </div>
   
   <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
     <p className="text-gray-400">&copy; 2025 RoGo. All rights reserved.</p>
     <div className="flex space-x-4 mt-4 md:mt-0">
       <a href="#" className="text-gray-400 hover:text-white">Terms</a>
       <a href="#" className="text-gray-400 hover:text-white">Privacy</a>
       <a href="#" className="text-gray-400 hover:text-white">Cookies</a>
     </div>
   </div>
 </div>
</footer>
  )
}

export default Footer

 
 


