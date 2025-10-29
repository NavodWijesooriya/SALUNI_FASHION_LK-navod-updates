import TermConditions from '@components/TermConditions';
import MainLayout from '@components/layout/MainLayout'
import Title from '@components/common/Title';

const page = () => {
    return (
        <div>
            <MainLayout>
                <Title text="Saluni Fashion - Terms & Conditions" />
            <TermConditions />
            </MainLayout>
        </div>
    )
}

export default page