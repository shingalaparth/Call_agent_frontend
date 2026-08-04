import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPurchasedNumbersApi } from "@/features/numberPool/store/numberPoolSlice";
import { Phone } from "lucide-react";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import Table from "@/shared/components/Table";
import SearchNumbersModal from "@/features/numberPool/components/SearchNumbersModal";
import ReleaseNumberModal from "@/features/numberPool/components/ReleaseNumberModal";
import NumberPoolColumns from "@/features/numberPool/table/NumberPoolColumns";

const NumberPoolPage = () => {
  const dispatch = useDispatch();
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [releaseModalOpen, setReleaseModalOpen] = useState(false);
  const [selectedNumber, setSelectedNumber] = useState(null);

  const { purchasedNumbers } = useSelector((state) => state.numberPool);

  useEffect(() => {
    dispatch(
      fetchPurchasedNumbersApi({
        select: {
          number: 1,
          provider: 1,
          countryCode: 1,
          numberType: 1,
          monthlyRateCents: 1,
          status: 1,
          createdAt: 1,
        },
      }),
    );
  }, [dispatch]);
  const { loading, data } = purchasedNumbers;

  const columns = NumberPoolColumns({
    onRelease: (number) => {
      setSelectedNumber(number);
      setReleaseModalOpen(true);
    },
  });

  const numberCount = (data ?? []).length;

  return (
    <div className="h-full overflow-y-auto">
      <div className="flex justify-end mb-3 px-1">
        <Button
          variant="secondary"
          className="shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer text-sm sm:text-base"
          onClick={() => setSearchModalOpen(true)}
        >
          <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
          Get a Number
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl md:text-2xl font-bold">
            <Phone className="h-5 w-5" />
            Phone Numbers
          </CardTitle>
          <CardDescription className="text-sm text-muted-foreground mt-1">
            {numberCount} number{numberCount !== 1 ? "s" : ""} in your pool
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table
            data={data ?? []}
            columns={columns}
            loading={loading}
            emptyMessage="No phone numbers purchased yet. Click 'Get a Number' to get started."
          />
        </CardContent>
      </Card>

      {searchModalOpen && (
        <SearchNumbersModal
          open={searchModalOpen}
          setOpen={setSearchModalOpen}
        />
      )}

      {releaseModalOpen && (
        <ReleaseNumberModal
          open={releaseModalOpen}
          setOpen={setReleaseModalOpen}
          number={selectedNumber}
        />
      )}
    </div>
  );
};

export default NumberPoolPage;
