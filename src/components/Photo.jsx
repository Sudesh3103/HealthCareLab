export default function Photo({ src, className = '', alt = '' }) {
  return src
    ? <img src={src} alt={alt} className={'photo ' + className} onError={e => { e.currentTarget.style.display = 'none' }} />
    : <div className={'photo placeholder ' + className} />
}
