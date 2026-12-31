export default function Card({ title, description, image, icon, action }) {
  return (
    <div className="box flex flex-col justify-between">
      <div>
        {icon && (
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1120]/30 text-[#F26B5B] ring-1 ring-white/15">
            {icon}
          </div>
        )}
        {image && <img src={image} alt="" className="mb-4 h-10 w-10" />}
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{description}</p>
      </div>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
