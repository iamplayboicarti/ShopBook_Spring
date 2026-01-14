const options = ['Truyện tranh', 'Tiểu Thuyết', 'Truyện ngắn', 'Kinh tế', 'Kỹ năng sống', 'Tâm lý']

export const SubNavHeaderComponent = () => {
  return (
    <section className='flex flex-row flex-wrap items-center justify-center w-full py-4 gap-5 bg-secondary'>
      {options.map((option) => (
        <div key={option} className='hover:underline cursor-pointer'>
          {option}
        </div>
      ))}
    </section>
  )
}
