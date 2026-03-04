export async function GET(request, {params}) {
  const {cabinId} = params;

  try {
    const [cabin, bookedDates] =
      await Promise.all[(getCabin(cabinId), getBookedDatesByCabinId(cabinId))];
    return Responce.json({
      cabin,
      bookedDates,
    });
  } catch (error) {
    return Responce.json({error: "cabin not found!"}, {status: 500});
  }
}

// export async function POST() {}

// export async function PUT() {}

// export async function DELETE() {}
