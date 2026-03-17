import React from "react";
import { Card, CardContent, Skeleton } from "@mui/material";

export const CityCardSkeleton: React.FC = () => {
  return (
    <Card>
      {/* Image skeleton */}
      <Skeleton
        variant="rectangular"
        height={140}
        animation="wave"
      />

      <CardContent>
        <Skeleton
          variant="text"
          height={24}
          width="70%"
          animation="wave"
        />
        <Skeleton
          variant="text"
          height={16}
          width="40%"
          animation="wave"
        />
      </CardContent>
    </Card>
  );
};

export default CityCardSkeleton;
