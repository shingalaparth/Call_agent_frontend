import { routes } from "@/app/routes/paths";
import { deleteAssistantAPI } from "@/features/voiceAssistant/store/voiceAssistantSlice";
import { FiLoader } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const DeleteVoiceAssistantModal = ({ assistantData, setOpen }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading } = useSelector(
    (state) => state.voiceAssistant.deleteVoiceAssistant,
  );

  const handleDelete = () => {
    dispatch(deleteAssistantAPI(assistantData._id)).then((res) => {
      if (res.data.status_code === 200) {
        setOpen(false);
        navigate(routes.wk.voiceAssistant.index);
      }
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-[#1a1a1a] border border-white/20 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-[#1a1a1a] z-10 px-8 py-5 w-full border-b border-white/10">
          <div className="flex justify-between items-center">
            <h3 className="text-2xl font-semibold text-white">
              Delete Assistant?
            </h3>
            <button
              onClick={() => setOpen(false)}
              className="text-gray-400 hover:text-white"
            >
              <IoClose size={24} />
            </button>
          </div>
        </div>
        <div className="px-8 py-5 text-white">
          <p className="text-lg">
            Are you sure? you want to delete {assistantData?.name}?
          </p>
          <div className="mt-10 flex gap-4 justify-end items-center">
            <button
              onClick={() => setOpen(false)}
              className="px-6 py-3 border border-white/20 rounded-xl text-white hover:bg-white/10 transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={handleDelete}
              disabled={loading}
              className="px-6 py-3 rounded-xl text-white flex items-center gap-2 transition-all duration-300 bg-red-500 hover:bg-red-700"
            >
              {loading && <FiLoader className="animate-spin" size={20} />}
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteVoiceAssistantModal;
