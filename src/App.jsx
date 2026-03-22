import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import facebook from '/FB.png'
import ig from '/IG 1.jpg'
import x from '/X.png'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='text-gray-700 bg-blue-500 h-full w-full'>
        {/* Nav bar */}
        <div >
          <ul className='flex mt-0 justify-center items-center gap-5'>
            <li className='hover:bg-blue-200 border-2 rounded-2xl p-3'><a href="#">Home</a></li>
            <li className='hover:bg-blue-200 border-2 rounded-2xl p-3'><a href="#About">About</a></li>
            <li className='hover:bg-blue-200 border-2 rounded-2xl p-3'><a href="#Services">Services</a></li>
            <li className='hover:bg-blue-200 border-2 rounded-2xl p-3'><a href="#Contact">Contact</a></li>
          </ul>

        </div>

        {/* Hero Section */}
        <section className='flex flec-col md:flex-row' id="#">
          <div className="font-semibold mt-2">
            <h2 className='text-center font-extrabold text-[25px]'>FULL BUSINESS WEBSITE LANDING PAGE</h2>
            <p>Our firm is built on a reputable foundation of steadfast
              values and client-centric service. As a resilient leader in
              the field, we provide efficient, high-impact strategies that
              ensure a lasting legacy of success for every client we serve.</p>
          </div>
        </section>

        <div>
          <button className='hover:bg-blue-100 border-2 rounded-2xl mt-3 mb-2 p-2'>Get started</button>
        </div>


        <section id="#About">
          <div className="font-semibold mt-2 mb-3">
            <h2 className='text-center'>About Business Website Landing Page</h2>
            <p>Our visionary team delivers innovative, scalable
              solutions. We remain client-centric and agile,
              ensuring a lucrative, reputable, and sustainable
              future for all.</p>
          </div>
        </section>

        <section className='w-full max-w-sum  rounded-3xl transition-colors' id='#Services'>
          <div className=' grid grid-cols-1 md:grid-cols-3 gap-3 w-full rounded-2xl shadow-2xl '>
            <div class="border-2 rounded-2xl hover:bg-blue-400">
              <div class="mb-4 flex items-center justify-center w-16 h-16 wrap bg-blue-100 rounded-xl mx-auto text-2xl">🚀</div>
              <h3 className='text-xl font-bold text-blue-900'>Web Development</h3>
              <p className='text-gray-600 text-sm leading-relaxed'>We build fast, responsive, and scalable web applications using the latest MERN stack technologies.</p>
              <a className='px-6 py-2 text-white rounded-full ' href="#contact" class="btn">Get Started</a>
            </div>

            <div class="border-2 rounded-2xl hover:bg-blue-400">
              <div class="mb-4 flex items-center justify-center w-16 h-16 wrap bg-blue-100 rounded-xl mx-auto text-2xl">🎨</div>
              <h3 className='text-xl font-bold text-blue-900'>UI/UX Design</h3>
              <p className='text-gray-600 text-sm leading-relaxed'>Creating intuitive and disruptive digital experiences that keep your users engaged and coming back.</p>
              <a className='px-6 py-2 text-white rounded-full' href="#contact" class="btn">Learn More</a>
            </div>

            <div class="object-fill border-2 rounded-2xl hover:bg-blue-400">
              <div class="mb-4 flex items-center justify-center w-16 h-16 wrap bg-blue-100 rounded-xl mx-auto text-2xl">📈</div>
              <h3 className='text-xl font-bold text-blue-900'>Digital Strategy</h3>
              <p className='text-gray-600 text-sm leading-relaxed'>Data-driven insights to help your business remain agile and lucrative in a competitive market.</p>
              <a className='px-6 py-2 text-white rounded-full' href="#contact" class="btn">View Details</a>
            </div>
          </div>
        </section>

        {/* Contact */}
        <div className='flex flex-col justify-center items-center'>
          <h3 className='font-semibold text-[20px]'>Contact us on</h3>
          <strong >Email: </strong>
          <span>Business@company.com</span>
          <div>
            <a href="https://wa.me/254XXXXXXXXX" target="_blank" class="contact-item">
              <strong>Chat with us instantly</strong>
            </a>
          </div>
        </div>

        <footer>
          <div>
            <h3 className='flex justify-center items-center font-extrabold mt-2 mb-4'>Business Website</h3>
            <div className='flex flex-row gap-6 justify-center items-center' >
              <img className='rounded-2xl h-9 w-12 object-cover wrap' src={facebook} alt="FB" />
              <img className='rounded-2xl h-9 w-12 object-cover wrap bg-blue-500' src={x} alt="X" />
              <img className='rounded-2xl h-9 w-12 object-cover wrap ' src={ig} alt="Instagram" />
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

export default App
