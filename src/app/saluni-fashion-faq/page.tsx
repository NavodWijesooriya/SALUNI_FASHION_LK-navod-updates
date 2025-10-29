import FAQ from '../../../components/FAQ';
import Mainlayout from '@components/layout/MainLayout';
import Title from '@components/common/Title'

export default function FAQPage() {
    return (
        <div>

            <Mainlayout>
               <Title text="Frequently Asked Questions" />
                <FAQ />
            </Mainlayout>

        </div>
    )
}