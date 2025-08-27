interface PageProps {
    params: Promise<{productId: string}>;
}

export default async function ProductDetail({params}: PageProps) {
    const {productId} = await params;
      return(
        <div>
            <h1>Este es mi id capturado: {productId}</h1>
        </div>
      );
}

