export default function Footer(){
  return (
    <footer className="border-t">
      <div className="container py-10 text-sm text-slate-600">
        <div>&copy; {new Date().getFullYear()} GreenLeaf Landscaping. All rights reserved.</div>
        <div className="mt-2">Licensed & Insured • Chicago & Suburbs</div>
      </div>
    </footer>
  )
}
