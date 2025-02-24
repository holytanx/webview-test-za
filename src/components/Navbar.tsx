'use client'


export default function Navbar() {

  return (
    <div className="bg-black fixed top-0 left-0 right-0 h-14 bg-white shadow-sm flex items-center"
      style={{
        paddingTop: 'env(safe-area-inset-top)',
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)'
      }}
    >
      <div className="flex w-full justify-center h-16">
        <div className="flex items-center text-white">
          Webview Demo
        </div>
      </div>
    </div>
  )
}