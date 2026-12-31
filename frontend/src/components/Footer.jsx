import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-footer-texture border-t border-[#1E4075] px-6 py-6 text-sm text-[#DCE6F5]">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
        <p className="flex items-center gap-2 font-semibold text-[#F2F2F2]">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#FF6864]" />
          SureSend © 2026
        </p>
        <div className="flex gap-5">
          <Link to="/privacy" className="transition-colors hover:text-[#FF6864]">Privacy</Link>
          <Link to="/terms" className="transition-colors hover:text-[#FF6864]">Terms</Link>
          <Link to="/support" className="transition-colors hover:text-[#FF6864]">Support</Link>
        </div>
        <div className="flex gap-5">
          <a href="https://github.com/itsvnsh/Sure-Send" target="_blank" rel="noreferrer" className="transition-colors hover:text-[#FF6864]">GitHub</a>
          <a href="https://www.linkedin.com/in/vansh-chowdhury-81406a2a6" target="_blank" rel="noreferrer" className="transition-colors hover:text-[#FF6864]">LinkedIn</a>
        </div>
      </div>
    </footer>
  )
}
