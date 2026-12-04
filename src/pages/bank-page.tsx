import { usePlayer } from "../firebase/session";

export const BankPage: React.FC = () => {
  const player = usePlayer();

  return (
    <>
      {Object.entries(player.items ?? {}).map(([itemId, quantity]) => {
        return <BankItem key={itemId} itemId={itemId} quantity={quantity} />;
      })}
    </>
  );
};

const BankItem: React.FC<{ itemId: string; quantity: number }> = ({
  itemId,
  quantity,
}) => {
  return (
    <span>
      {itemId}: {quantity}
    </span>
  );
};
