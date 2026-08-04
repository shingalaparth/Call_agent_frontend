import AddWhatsAppNumberModal from "@/features/whatsappNumbers/components/AddWhatsAppNumberModal";
import DeleteWhatsAppNumberModal from "@/features/whatsappNumbers/components/DeleteWhatsAppNumberModal";
import EditWhatsAppNumberModal from "@/features/whatsappNumbers/components/EditWhatsAppNumberModal";
import { fetchWhatsappNumbersAPI } from "@/features/whatsappNumbers/store/whatsappNumbersSlice";
import WhatsAppNumberColumns from "@/features/whatsappNumbers/table/WhatsAppNumberColumns";
import Table from "@/shared/components/Table";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { MessageCircle, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const WhatsAppNumbersPage = () => {
  const dispatch = useDispatch();
  const { whatsappNumberList } = useSelector((s) => s.whatsappNumbers);

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedNumber, setSelectedNumber] = useState(null);

  useEffect(() => {
    dispatch(fetchWhatsappNumbersAPI());
  }, [dispatch]);

  const { loading, data } = whatsappNumberList;
  const numbers = data ?? [];

  const columns = WhatsAppNumberColumns({
    onEdit: (number) => {
      setSelectedNumber(number);
      setEditModalOpen(true);
    },
    onDelete: (number) => {
      setSelectedNumber(number);
      setDeleteModalOpen(true);
    },
  });

  return (
    <div className="h-full overflow-y-auto">
      <div className="flex justify-end mb-3 px-1">
        <Button
          variant="secondary"
          className="shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer text-sm sm:text-base"
          onClick={() => setAddModalOpen(true)}
        >
          <Plus className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
          Add Number
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl md:text-2xl font-bold">
            <MessageCircle className="h-5 w-5" />
            WhatsApp Numbers
          </CardTitle>
          <CardDescription className="text-sm text-muted-foreground mt-1">
            {numbers.length} number{numbers.length !== 1 ? "s" : ""} registered
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table
            data={numbers}
            columns={columns}
            loading={loading}
            emptyMessage="No WhatsApp numbers added yet. Click 'Add Number' to get started."
          />
        </CardContent>
      </Card>

      <AddWhatsAppNumberModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
      />

      {editModalOpen && (
        <EditWhatsAppNumberModal
          open={editModalOpen}
          onClose={() => {
            setEditModalOpen(false);
            setSelectedNumber(null);
          }}
          number={selectedNumber}
        />
      )}

      {deleteModalOpen && (
        <DeleteWhatsAppNumberModal
          open={deleteModalOpen}
          onClose={() => {
            setDeleteModalOpen(false);
            setSelectedNumber(null);
          }}
          number={selectedNumber}
        />
      )}
    </div>
  );
};

export default WhatsAppNumbersPage;
