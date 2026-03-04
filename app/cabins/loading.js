import Spinner from "../_components/SpinnerMini";

export default function loading() {
  return (
    <div className="grid items-center justify-center">
      <Spinner />
      <p className="text-xl text-primary-200">Loading cabins...</p>
    </div>
  );
}
