import { useNavigate } from 'react-router-dom'

export default function BackButton({ onClick }: { onClick?: () => void }) {
  const navigate = useNavigate()

  const goBack = () => {
    if (window.history.state?.idx > 0) navigate(-1)
    else navigate('/catalogo')
  }

  return (
    <button
      type="button"
      onClick={onClick ?? goBack}
      aria-label="Regresar"
      className="mb-4 grid place-items-center w-11 h-11 bg-brand-yellow text-black border-4 border-brand-black rounded-full hover:scale-110 transition-transform focus-visible:ring-4 focus-visible:ring-white"
    >
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
        <path d="M19 12H5M11 6l-6 6 6 6" />
      </svg>
    </button>
  )
}