import React from 'react'

import { useState } from 'react'
import { Dialog, DialogPanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { NavLink,Link } from 'react-router-dom'

const navigation = [
  { name: 'CREDIT', href: '/credit' },
  { name: 'DEBIT', href: '/debit' },
  { name: 'APP', href: '/app' },
  { name: 'LEARN', href: '/learn' },
  
 
]

const Header = () => {
 const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  return (
    <div>
         <header className="Nav absolute mt-5 container mx-auto inset-x-0 top-0 z-50" id='header1'>
                <nav aria-label="Global" className="flex items-center justify-between p-6 lg:px-8">
                  <div className="flex lg:flex-1">
                    <Link to="/" className="-m-1.5 p-1.5">
                      <h1 >Sable</h1>
                    </Link>
                  </div>
                  <div className="flex lg:hidden">
                    <button
                      type="button"
                      onClick={() => setMobileMenuOpen(true)}
                      className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
                    >
                      <span className="sr-only">Open main menu</span>
                      <Bars3Icon aria-hidden="true" className="size-6" />
                    </button>
                  </div>
                  <div className="hidden lg:flex lg:gap-x-12">
                    {navigation.map((item) => (
                      <NavLink key={item.name} to={item.href} className={({isActive})=>{
                        return isActive ? "text-xs/2  text-white font-thin no-underline": "text-xs/2 white font-thin no-underline"

                      }}>
                        {item.name}
                      </NavLink>
                    ))}
                  </div>
                  <div className="hidden lg:flex lg:flex-1 lg:justify-end">
                    <Link to="/login" className="text-sm/6 font-semibold text-gray-900">
                      Log in <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </nav>
                <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
                  <div className="fixed inset-0 z-50" />
                  <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-black p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
                    <div className="flex items-center justify-between">
                      <a href="#" className="-m-1.5 p-1.5">
                        <span className="sr-only">Your Company</span>
                        
                      </a>
                      <button
                        type="button"
                        onClick={() => setMobileMenuOpen(false)}
                        className="-m-2.5 rounded-md p-2.5 text-gray-700"
                      >
                        <span className="sr-only">Close menu</span>
                        <XMarkIcon aria-hidden="true" className="size-6" />
                      </button>
                    </div>
                    <div className="mt-6 flow-root">
                      <div className="-my-6 divide-y divide-gray-500/10">
                        <div className="space-y-2 py-6">
                          {navigation.map((item) => (
                            <NavLink
                              key={item.name}
                              to={item.href}
                              className={({isActive})=>{
                                return isActive?"-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-blue-700 hover:bg-gray-50":"-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                              }}
                            >
                              {item.name}
                            </NavLink>
                          ))}
                        </div>
                        <div className="py-6">
                          <Link
                            to="/login"
                            className="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                          >
                            Log in
                          </Link>
                        </div>
                      </div>
                    </div>
                  </DialogPanel>
                </Dialog>
              </header>
      
    </div>
  )
}

export default Header
