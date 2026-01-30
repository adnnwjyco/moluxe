import { Feather } from 'lucide-react';

const NoResults = () => {
    return ( 
        <div className="flex flex-col gap-5 items-center justify-center h-full w-full text-neutral-500">
            <Feather size='85' strokeWidth='1'/>
            <div className='flex flex-col items-center gap-3'>
                <h1 className='font-semibold text-xl'>Tidak ada produk dalam kategori ini!</h1>
                <h2>Silakan periksa kembali atau hubungi admin jika ini keliru!</h2>
            </div>
        </div>
     );
}
 
export default NoResults;