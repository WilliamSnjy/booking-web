function ModalBox({text}){
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
                <h2 className="text-xl font-bold">{text} 🎉</h2>
            </div>
        </div>
    )
}

export default ModalBox