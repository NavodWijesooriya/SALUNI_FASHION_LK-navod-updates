import SaluniBlog from '@components/SaluniBlog';
import MainLayout from '@components/layout/MainLayout';
import Title from '@components/common/Title'

const page = () => {
  return (
    <div>
      <MainLayout>
        <Title text="SALUNI FASHION BLOG" />
      <SaluniBlog />
      </MainLayout>
    </div>
  )
} 

export default page;