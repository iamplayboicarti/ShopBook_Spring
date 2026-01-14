import React from 'react'
import { InfoCartDetailComponent } from './components/InfoCartDetailComponent'
import { mangaFake } from '@/mockData/user'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const CardDetailView: React.FC = () => {
  const [isShowMoreText, setIsShowMoreText] = React.useState<boolean>(false)
  return (
    <div className='container flex flex-row flex-wrap justify-center p-10 mx-auto '>
      <div className='flex flex-col border h-fit w-[30%]'>
        <div className='flex flex-col items-center p-5 space-y-5'>
          <div>
            <img src={mangaFake[3].link} className='w-[300px] object-cover' alt='cover' />
          </div>
          <div className='flex w-full text-gray-700'>
            Lúc Mộc Tử Tinh năm tuổi, một cậu bé đẹp trai tên Tư Nam đã xuất hiện trong đời cô như cơn gió mùa xuân và
            trở thành thanh mai trúc mã của cô. Lần đầu gặp, cô đang nghịch bùn đất nên bị Tư Nam chê, cứ tưởng sẽ bị
            ghét nhưng Tử Tinh không hay rằng, thiếu niên lạnh lùng mà rực rỡ ấy vẫn luôn bị sự cởi mở và nụ cười tươi
            của cô thu hút, tình cảm ấy cũng tăng dần lên theo tháng năm, càng lúc càng sâu đậm... (*Tên gốc: Tinh Thần
            Vu Ngã, "Tinh" trong tên nữ chính có nghĩa là ngôi sao)
          </div>
        </div>
      </div>

      <div className='flex flex-col px-10 space-y-5 2xl:mt-0'>
        <div className='w-[640px] flex flex-col space-y-4'>
          <p className='text-2xl font-bold text-black'>Ore ga Kokuhaku Sarete Kara, Ojou no Yousu ga Okashii</p>
          <p className='text-xl font-bold '>
            Giá: <span className='text-blue-500'>150.000đ</span>
          </p>
        </div>

        <InfoCartDetailComponent />

        <div className='w-[640px] flex flex-col bg-orange-50 rounded-md p-4 space-y-4'>
          <div className='flex flex-col w-full space-y-2 text-xl font-bold text-black'>
            <p>Thông tin sách</p>
            <div className='w-full text-base font-light'>
              Lúc Mộc Tử Tinh năm tuổi, một cậu bé đẹp trai tên Tư Nam đã xuất hiện trong đời cô như cơn gió mùa xuân và
              trở thành thanh mai trúc mã của cô. Lần đầu gặp, cô đang nghịch bùn đất nên bị Tư Nam chê, cứ tưởng sẽ bị
              ghét nhưng Tử Tinh không hay rằng, thiếu niên lạnh lùng mà rực rỡ ấy vẫn luôn bị sự cởi mở và nụ cười tươi
              của cô thu hút, tình cảm ấy cũng tăng dần lên theo tháng năm, càng lúc càng sâu đậm... (*Tên gốc: Tinh
              Thần Vu Ngã, "Tinh" trong tên nữ chính có nghĩa là ngôi sao)
            </div>
          </div>
        </div>

        <div className='w-[640px] flex flex-col bg-orange-50 rounded-md p-4 space-y-4'>
          <div className='flex flex-col w-full space-y-2 text-xl font-bold text-black'>
            <p className='font-bold text-black'>Mô tả sản phẩm</p>
          </div>
          <p
            className={cn('text-base font-light', {
              'line-clamp-3': !isShowMoreText,
            })}
          >
            Lúc Mộc Tử Tinh năm tuổi, một cậu bé đẹp trai tên Tư Nam đã xuất hiện trong đời cô như cơn gió mùa xuân và
            trở thành thanh mai trúc mã của cô. Lần đầu gặp, cô đang nghịch bùn đất nên bị Tư Nam chê, cứ tưởng sẽ bị
            ghét nhưng Tử Tinh không hay rằng, thiếu niên lạnh lùng mà rực rỡ ấy vẫn luôn bị sự cởi mở và nụ cười tươi
            của cô thu hút, tình cảm ấy cũng tăng dần lên theo tháng năm, càng lúc càng sâu đậm... (*Tên gốc: Tinh Thần
            Vu Ngã, "Tinh" trong tên nữ chính có nghĩa là ngôi sao) Lúc Mộc Tử Tinh năm tuổi, một cậu bé đẹp trai tên Tư
            Nam đã xuất hiện trong đời cô như cơn gió mùa xuân và trở thành thanh mai trúc mã của cô. Lần đầu gặp, cô
            đang nghịch bùn đất nên bị Tư Nam chê, cứ tưởng sẽ bị ghét nhưng Tử Tinh không hay rằng, thiếu niên lạnh
            lùng mà rực rỡ ấy vẫn luôn bị sự cởi mở và nụ cười tươi của cô thu hút, tình cảm ấy cũng tăng dần lên theo
            tháng năm, càng lúc càng sâu đậm... (*Tên gốc: Tinh Thần Vu Ngã, "Tinh" trong tên nữ chính có nghĩa là ngôi
            sao)
          </p>
          <Button
            onClick={() => {
              setIsShowMoreText(!isShowMoreText)
            }}
            className='bg-orange-300 font-semibold hover:bg-orange-400'
          >
            Xem thêm
          </Button>
        </div>
      </div>
    </div>
  )
}

export default CardDetailView
