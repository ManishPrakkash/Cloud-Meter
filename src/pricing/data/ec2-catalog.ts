// AUTO-GENERATED FILE. DO NOT EDIT.
// Source: Amazon EC2 Instance.csv (sha256 a649aa4ee98c7d2b)
// Deterministic: the same CSV always produces the same file, so this file can be committed.

export interface EC2InstanceSpec {
  provider: "aws";
  instanceType: string;
  instanceFamily: string;
  vCPU: number;
  memoryGiB: number;
  architecture: string[];
  networkPerformance: string;
  region: string;
  pricing: {
    operatingSystem: "linux";
    purchaseOption: "on-demand";
    hourlyUSD: number;
    monthlyUSD: number;
  };
}

export const ec2Catalog: EC2InstanceSpec[] = [
  {
    "provider": "aws",
    "instanceType": "t4g.nano",
    "instanceFamily": "t4g",
    "vCPU": 2,
    "memoryGiB": 0.5,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0042,
      "monthlyUSD": 3.066
    }
  },
  {
    "provider": "aws",
    "instanceType": "t3a.nano",
    "instanceFamily": "t3a",
    "vCPU": 2,
    "memoryGiB": 0.5,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0047,
      "monthlyUSD": 3.431
    }
  },
  {
    "provider": "aws",
    "instanceType": "t3.nano",
    "instanceFamily": "t3",
    "vCPU": 2,
    "memoryGiB": 0.5,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0052,
      "monthlyUSD": 3.796
    }
  },
  {
    "provider": "aws",
    "instanceType": "t2.nano",
    "instanceFamily": "t2",
    "vCPU": 1,
    "memoryGiB": 0.5,
    "architecture": [
      "i386",
      "x86_64"
    ],
    "networkPerformance": "Low to Moderate",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0058,
      "monthlyUSD": 4.234
    }
  },
  {
    "provider": "aws",
    "instanceType": "t4g.micro",
    "instanceFamily": "t4g",
    "vCPU": 2,
    "memoryGiB": 1,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0084,
      "monthlyUSD": 6.132
    }
  },
  {
    "provider": "aws",
    "instanceType": "t3a.micro",
    "instanceFamily": "t3a",
    "vCPU": 2,
    "memoryGiB": 1,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0094,
      "monthlyUSD": 6.862
    }
  },
  {
    "provider": "aws",
    "instanceType": "t3.micro",
    "instanceFamily": "t3",
    "vCPU": 2,
    "memoryGiB": 1,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0104,
      "monthlyUSD": 7.592
    }
  },
  {
    "provider": "aws",
    "instanceType": "t2.micro",
    "instanceFamily": "t2",
    "vCPU": 1,
    "memoryGiB": 1,
    "architecture": [
      "i386",
      "x86_64"
    ],
    "networkPerformance": "Low to Moderate",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0116,
      "monthlyUSD": 8.468
    }
  },
  {
    "provider": "aws",
    "instanceType": "t4g.small",
    "instanceFamily": "t4g",
    "vCPU": 2,
    "memoryGiB": 2,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0168,
      "monthlyUSD": 12.264
    }
  },
  {
    "provider": "aws",
    "instanceType": "t3a.small",
    "instanceFamily": "t3a",
    "vCPU": 2,
    "memoryGiB": 2,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0188,
      "monthlyUSD": 13.724
    }
  },
  {
    "provider": "aws",
    "instanceType": "t3.small",
    "instanceFamily": "t3",
    "vCPU": 2,
    "memoryGiB": 2,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0208,
      "monthlyUSD": 15.184
    }
  },
  {
    "provider": "aws",
    "instanceType": "t2.small",
    "instanceFamily": "t2",
    "vCPU": 1,
    "memoryGiB": 2,
    "architecture": [
      "i386",
      "x86_64"
    ],
    "networkPerformance": "Low to Moderate",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.023,
      "monthlyUSD": 16.79
    }
  },
  {
    "provider": "aws",
    "instanceType": "t4g.medium",
    "instanceFamily": "t4g",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0336,
      "monthlyUSD": 24.528
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6g.medium",
    "instanceFamily": "c6g",
    "vCPU": 1,
    "memoryGiB": 2,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.034,
      "monthlyUSD": 24.82
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7g.medium",
    "instanceFamily": "c7g",
    "vCPU": 1,
    "memoryGiB": 2,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0363,
      "monthlyUSD": 26.499
    }
  },
  {
    "provider": "aws",
    "instanceType": "t3a.medium",
    "instanceFamily": "t3a",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0376,
      "monthlyUSD": 27.448
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6gd.medium",
    "instanceFamily": "c6gd",
    "vCPU": 1,
    "memoryGiB": 2,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0384,
      "monthlyUSD": 28.031999999999996
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6g.medium",
    "instanceFamily": "m6g",
    "vCPU": 1,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0385,
      "monthlyUSD": 28.105
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8g.medium",
    "instanceFamily": "c8g",
    "vCPU": 1,
    "memoryGiB": 2,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0399,
      "monthlyUSD": 29.127
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7g.medium",
    "instanceFamily": "m7g",
    "vCPU": 1,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0408,
      "monthlyUSD": 29.784000000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "t3.medium",
    "instanceFamily": "t3",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0416,
      "monthlyUSD": 30.368
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6gn.medium",
    "instanceFamily": "c6gn",
    "vCPU": 1,
    "memoryGiB": 2,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 16 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0432,
      "monthlyUSD": 31.536
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9g.medium",
    "instanceFamily": "c9g",
    "vCPU": 1,
    "memoryGiB": 2,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0435,
      "monthlyUSD": 31.755
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8g.medium",
    "instanceFamily": "m8g",
    "vCPU": 1,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0449,
      "monthlyUSD": 32.777
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6gd.medium",
    "instanceFamily": "m6gd",
    "vCPU": 1,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0452,
      "monthlyUSD": 32.995999999999995
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gd.medium",
    "instanceFamily": "c7gd",
    "vCPU": 1,
    "memoryGiB": 2,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0454,
      "monthlyUSD": 33.142
    }
  },
  {
    "provider": "aws",
    "instanceType": "t2.medium",
    "instanceFamily": "t2",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "i386",
      "x86_64"
    ],
    "networkPerformance": "Low to Moderate",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0464,
      "monthlyUSD": 33.872
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9g.medium",
    "instanceFamily": "m9g",
    "vCPU": 1,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0489,
      "monthlyUSD": 35.697
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gd.medium",
    "instanceFamily": "c8gd",
    "vCPU": 1,
    "memoryGiB": 2,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.049,
      "monthlyUSD": 35.77
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6g.medium",
    "instanceFamily": "r6g",
    "vCPU": 1,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0504,
      "monthlyUSD": 36.792
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7a.medium",
    "instanceFamily": "c7a",
    "vCPU": 1,
    "memoryGiB": 2,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0513,
      "monthlyUSD": 37.449
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9gd.medium",
    "instanceFamily": "c9gd",
    "vCPU": 1,
    "memoryGiB": 2,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0534,
      "monthlyUSD": 38.982
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7gd.medium",
    "instanceFamily": "m7gd",
    "vCPU": 1,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0534,
      "monthlyUSD": 38.982
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7g.medium",
    "instanceFamily": "r7g",
    "vCPU": 1,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0536,
      "monthlyUSD": 39.128
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8a.medium",
    "instanceFamily": "c8a",
    "vCPU": 1,
    "memoryGiB": 2,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0539,
      "monthlyUSD": 39.347
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6gd.medium",
    "instanceFamily": "r6gd",
    "vCPU": 1,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0576,
      "monthlyUSD": 42.048
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gd.medium",
    "instanceFamily": "m8gd",
    "vCPU": 1,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0577,
      "monthlyUSD": 42.121
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7a.medium",
    "instanceFamily": "m7a",
    "vCPU": 1,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.058,
      "monthlyUSD": 42.34
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8g.medium",
    "instanceFamily": "r8g",
    "vCPU": 1,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0589,
      "monthlyUSD": 42.997
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gb.medium",
    "instanceFamily": "c8gb",
    "vCPU": 1,
    "memoryGiB": 2,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 16.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0593,
      "monthlyUSD": 43.289
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gn.medium",
    "instanceFamily": "c8gn",
    "vCPU": 1,
    "memoryGiB": 2,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0593,
      "monthlyUSD": 43.289
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8a.medium",
    "instanceFamily": "m8a",
    "vCPU": 1,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0609,
      "monthlyUSD": 44.457
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gn.medium",
    "instanceFamily": "c7gn",
    "vCPU": 1,
    "memoryGiB": 2,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0624,
      "monthlyUSD": 45.552
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9gd.medium",
    "instanceFamily": "m9gd",
    "vCPU": 1,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0629,
      "monthlyUSD": 45.917
    }
  },
  {
    "provider": "aws",
    "instanceType": "t4g.large",
    "instanceFamily": "t4g",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0672,
      "monthlyUSD": 49.056
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6g.large",
    "instanceFamily": "c6g",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.068,
      "monthlyUSD": 49.64
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7gd.medium",
    "instanceFamily": "r7gd",
    "vCPU": 1,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.068,
      "monthlyUSD": 49.64
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7g.large",
    "instanceFamily": "c7g",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0725,
      "monthlyUSD": 52.925
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gb.medium",
    "instanceFamily": "m8gb",
    "vCPU": 1,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 16.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0728,
      "monthlyUSD": 53.144000000000005
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gn.medium",
    "instanceFamily": "m8gn",
    "vCPU": 1,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0728,
      "monthlyUSD": 53.144000000000005
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gd.medium",
    "instanceFamily": "r8gd",
    "vCPU": 1,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0735,
      "monthlyUSD": 53.654999999999994
    }
  },
  {
    "provider": "aws",
    "instanceType": "t3a.large",
    "instanceFamily": "t3a",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0752,
      "monthlyUSD": 54.896
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7a.medium",
    "instanceFamily": "r7a",
    "vCPU": 1,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0761,
      "monthlyUSD": 55.553
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6a.large",
    "instanceFamily": "c6a",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0765,
      "monthlyUSD": 55.845
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6gd.large",
    "instanceFamily": "c6gd",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0768,
      "monthlyUSD": 56.06399999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5a.large",
    "instanceFamily": "c5a",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.077,
      "monthlyUSD": 56.21
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6g.large",
    "instanceFamily": "m6g",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.077,
      "monthlyUSD": 56.21
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8g.large",
    "instanceFamily": "c8g",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0798,
      "monthlyUSD": 58.254
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8a.medium",
    "instanceFamily": "r8a",
    "vCPU": 1,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0799,
      "monthlyUSD": 58.327
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7g.large",
    "instanceFamily": "m7g",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0816,
      "monthlyUSD": 59.568000000000005
    }
  },
  {
    "provider": "aws",
    "instanceType": "t3.large",
    "instanceFamily": "t3",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0832,
      "monthlyUSD": 60.736
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2gd.medium",
    "instanceFamily": "x2gd",
    "vCPU": 1,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0835,
      "monthlyUSD": 60.955000000000005
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i-flex.large",
    "instanceFamily": "c7i-flex",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0848,
      "monthlyUSD": 61.904
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5.large",
    "instanceFamily": "c5",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.085,
      "monthlyUSD": 62.050000000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6i.large",
    "instanceFamily": "c6i",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.085,
      "monthlyUSD": 62.050000000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5ad.large",
    "instanceFamily": "c5ad",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.086,
      "monthlyUSD": 62.779999999999994
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5a.large",
    "instanceFamily": "m5a",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.086,
      "monthlyUSD": 62.779999999999994
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6gn.large",
    "instanceFamily": "c6gn",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0864,
      "monthlyUSD": 63.072
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6a.large",
    "instanceFamily": "m6a",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0864,
      "monthlyUSD": 63.072
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9g.large",
    "instanceFamily": "c9g",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0869,
      "monthlyUSD": 63.437000000000005
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i-flex.large",
    "instanceFamily": "c8i-flex",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.089,
      "monthlyUSD": 64.97
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i.large",
    "instanceFamily": "c7i",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0893,
      "monthlyUSD": 65.18900000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8g.large",
    "instanceFamily": "m8g",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0898,
      "monthlyUSD": 65.554
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6gd.large",
    "instanceFamily": "m6gd",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0904,
      "monthlyUSD": 65.99199999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gd.large",
    "instanceFamily": "c7gd",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0907,
      "monthlyUSD": 66.211
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gb.medium",
    "instanceFamily": "r8gb",
    "vCPU": 1,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 16.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0911,
      "monthlyUSD": 66.503
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gn.medium",
    "instanceFamily": "r8gn",
    "vCPU": 1,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0911,
      "monthlyUSD": 66.503
    }
  },
  {
    "provider": "aws",
    "instanceType": "t2.large",
    "instanceFamily": "t2",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Low to Moderate",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0928,
      "monthlyUSD": 67.744
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i.large",
    "instanceFamily": "c8i",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0937,
      "monthlyUSD": 68.40100000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i-flex.large",
    "instanceFamily": "m7i-flex",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0958,
      "monthlyUSD": 69.934
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5d.large",
    "instanceFamily": "c5d",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.096,
      "monthlyUSD": 70.08
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5.large",
    "instanceFamily": "m5",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.096,
      "monthlyUSD": 70.08
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6i.large",
    "instanceFamily": "m6i",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.096,
      "monthlyUSD": 70.08
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8g.medium",
    "instanceFamily": "x8g",
    "vCPU": 1,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0977,
      "monthlyUSD": 71.321
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9g.large",
    "instanceFamily": "m9g",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.0978,
      "monthlyUSD": 71.394
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gd.large",
    "instanceFamily": "c8gd",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.098,
      "monthlyUSD": 71.54
    }
  },
  {
    "provider": "aws",
    "instanceType": "c4.large",
    "instanceFamily": "c4",
    "vCPU": 2,
    "memoryGiB": 3.75,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Moderate",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1,
      "monthlyUSD": 73
    }
  },
  {
    "provider": "aws",
    "instanceType": "m4.large",
    "instanceFamily": "m4",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Moderate",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1,
      "monthlyUSD": 73
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i-flex.large",
    "instanceFamily": "m8i-flex",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1006,
      "monthlyUSD": 73.438
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6id.large",
    "instanceFamily": "c6id",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1008,
      "monthlyUSD": 73.584
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i.large",
    "instanceFamily": "m7i",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1008,
      "monthlyUSD": 73.584
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6g.large",
    "instanceFamily": "r6g",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1008,
      "monthlyUSD": 73.584
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7a.large",
    "instanceFamily": "c7a",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1026,
      "monthlyUSD": 74.898
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5ad.large",
    "instanceFamily": "m5ad",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.103,
      "monthlyUSD": 75.19
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8azn.medium",
    "instanceFamily": "m8azn",
    "vCPU": 1,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1032,
      "monthlyUSD": 75.336
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i.large",
    "instanceFamily": "m8i",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1058,
      "monthlyUSD": 77.23400000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9gd.large",
    "instanceFamily": "c9gd",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1068,
      "monthlyUSD": 77.964
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7gd.large",
    "instanceFamily": "m7gd",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1068,
      "monthlyUSD": 77.964
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7g.large",
    "instanceFamily": "r7g",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1071,
      "monthlyUSD": 78.183
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8a.large",
    "instanceFamily": "c8a",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1078,
      "monthlyUSD": 78.694
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5n.large",
    "instanceFamily": "c5n",
    "vCPU": 2,
    "memoryGiB": 5.25,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.108,
      "monthlyUSD": 78.84
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8id.large",
    "instanceFamily": "c8id",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1109,
      "monthlyUSD": 80.957
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5d.large",
    "instanceFamily": "m5d",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.113,
      "monthlyUSD": 82.49000000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5a.large",
    "instanceFamily": "r5a",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.113,
      "monthlyUSD": 82.49000000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6in.large",
    "instanceFamily": "c6in",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1134,
      "monthlyUSD": 82.782
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6a.large",
    "instanceFamily": "r6a",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1134,
      "monthlyUSD": 82.782
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6gd.large",
    "instanceFamily": "r6gd",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1152,
      "monthlyUSD": 84.096
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gd.large",
    "instanceFamily": "m8gd",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1153,
      "monthlyUSD": 84.169
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7a.large",
    "instanceFamily": "m7a",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1159,
      "monthlyUSD": 84.607
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8g.large",
    "instanceFamily": "r8g",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1178,
      "monthlyUSD": 85.994
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gb.large",
    "instanceFamily": "c8gb",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1185,
      "monthlyUSD": 86.505
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gn.large",
    "instanceFamily": "c8gn",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1185,
      "monthlyUSD": 86.505
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6id.large",
    "instanceFamily": "m6id",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1187,
      "monthlyUSD": 86.651
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5n.large",
    "instanceFamily": "m5n",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.119,
      "monthlyUSD": 86.86999999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8a.large",
    "instanceFamily": "m8a",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1217,
      "monthlyUSD": 88.84100000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gn.large",
    "instanceFamily": "c7gn",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1248,
      "monthlyUSD": 91.104
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9gd.large",
    "instanceFamily": "m9gd",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1257,
      "monthlyUSD": 91.76100000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5.large",
    "instanceFamily": "r5",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.126,
      "monthlyUSD": 91.98
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6i.large",
    "instanceFamily": "r6i",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.126,
      "monthlyUSD": 91.98
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8id.large",
    "instanceFamily": "m8id",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1305,
      "monthlyUSD": 95.265
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5ad.large",
    "instanceFamily": "r5ad",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.131,
      "monthlyUSD": 95.63000000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i-flex.large",
    "instanceFamily": "r8i-flex",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.132,
      "monthlyUSD": 96.36
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7i.large",
    "instanceFamily": "r7i",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1323,
      "monthlyUSD": 96.57900000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "r4.large",
    "instanceFamily": "r4",
    "vCPU": 2,
    "memoryGiB": 15.25,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.133,
      "monthlyUSD": 97.09
    }
  },
  {
    "provider": "aws",
    "instanceType": "t4g.xlarge",
    "instanceFamily": "t4g",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1344,
      "monthlyUSD": 98.112
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6g.xlarge",
    "instanceFamily": "c6g",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.136,
      "monthlyUSD": 99.28
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5dn.large",
    "instanceFamily": "m5dn",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.136,
      "monthlyUSD": 99.28
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ib.large",
    "instanceFamily": "c8ib",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 16.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1361,
      "monthlyUSD": 99.353
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8in.large",
    "instanceFamily": "c8in",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1361,
      "monthlyUSD": 99.353
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7gd.large",
    "instanceFamily": "r7gd",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1361,
      "monthlyUSD": 99.353
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i.large",
    "instanceFamily": "r8i",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1389,
      "monthlyUSD": 101.39699999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6in.large",
    "instanceFamily": "m6in",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1392,
      "monthlyUSD": 101.616
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5d.large",
    "instanceFamily": "r5d",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.144,
      "monthlyUSD": 105.11999999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "is4gen.medium",
    "instanceFamily": "is4gen",
    "vCPU": 1,
    "memoryGiB": 6,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1441,
      "monthlyUSD": 105.193
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7g.xlarge",
    "instanceFamily": "c7g",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.145,
      "monthlyUSD": 105.85
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gb.large",
    "instanceFamily": "m8gb",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1455,
      "monthlyUSD": 106.21499999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gn.large",
    "instanceFamily": "m8gn",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1455,
      "monthlyUSD": 106.21499999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gd.large",
    "instanceFamily": "r8gd",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.147,
      "monthlyUSD": 107.30999999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5b.large",
    "instanceFamily": "r5b",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.149,
      "monthlyUSD": 108.77
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5n.large",
    "instanceFamily": "r5n",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.149,
      "monthlyUSD": 108.77
    }
  },
  {
    "provider": "aws",
    "instanceType": "t3a.xlarge",
    "instanceFamily": "t3a",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1504,
      "monthlyUSD": 109.792
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6id.large",
    "instanceFamily": "r6id",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1512,
      "monthlyUSD": 110.376
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7a.large",
    "instanceFamily": "r7a",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1522,
      "monthlyUSD": 111.106
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6a.xlarge",
    "instanceFamily": "c6a",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.153,
      "monthlyUSD": 111.69
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6gd.xlarge",
    "instanceFamily": "c6gd",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1536,
      "monthlyUSD": 112.12799999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5a.xlarge",
    "instanceFamily": "c5a",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.154,
      "monthlyUSD": 112.42
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6g.xlarge",
    "instanceFamily": "m6g",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.154,
      "monthlyUSD": 112.42
    }
  },
  {
    "provider": "aws",
    "instanceType": "i4g.large",
    "instanceFamily": "i4g",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1544,
      "monthlyUSD": 112.712
    }
  },
  {
    "provider": "aws",
    "instanceType": "i3.large",
    "instanceFamily": "i3",
    "vCPU": 2,
    "memoryGiB": 15.25,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.156,
      "monthlyUSD": 113.88
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6idn.large",
    "instanceFamily": "m6idn",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1591,
      "monthlyUSD": 116.143
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8g.xlarge",
    "instanceFamily": "c8g",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1595,
      "monthlyUSD": 116.435
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8a.large",
    "instanceFamily": "r8a",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1598,
      "monthlyUSD": 116.654
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7g.xlarge",
    "instanceFamily": "m7g",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1632,
      "monthlyUSD": 119.13600000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5zn.large",
    "instanceFamily": "m5zn",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1652,
      "monthlyUSD": 120.596
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8id.large",
    "instanceFamily": "r8id",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1663,
      "monthlyUSD": 121.399
    }
  },
  {
    "provider": "aws",
    "instanceType": "t3.xlarge",
    "instanceFamily": "t3",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1664,
      "monthlyUSD": 121.472
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5dn.large",
    "instanceFamily": "r5dn",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.167,
      "monthlyUSD": 121.91000000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2gd.large",
    "instanceFamily": "x2gd",
    "vCPU": 2,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.167,
      "monthlyUSD": 121.91000000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ib.large",
    "instanceFamily": "m8ib",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 16.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1671,
      "monthlyUSD": 121.983
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8in.large",
    "instanceFamily": "m8in",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1671,
      "monthlyUSD": 121.983
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i-flex.xlarge",
    "instanceFamily": "c7i-flex",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1696,
      "monthlyUSD": 123.808
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5.xlarge",
    "instanceFamily": "c5",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.17,
      "monthlyUSD": 124.10000000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6i.xlarge",
    "instanceFamily": "c6i",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.17,
      "monthlyUSD": 124.10000000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ine.large",
    "instanceFamily": "c8ine",
    "vCPU": 2,
    "memoryGiB": 4,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "3.125 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1701,
      "monthlyUSD": 124.173
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8g.large",
    "instanceFamily": "i8g",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1716,
      "monthlyUSD": 125.268
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5ad.xlarge",
    "instanceFamily": "c5ad",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.172,
      "monthlyUSD": 125.55999999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "i4i.large",
    "instanceFamily": "i4i",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.172,
      "monthlyUSD": 125.55999999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5a.xlarge",
    "instanceFamily": "m5a",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.172,
      "monthlyUSD": 125.55999999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6gn.xlarge",
    "instanceFamily": "c6gn",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1728,
      "monthlyUSD": 126.144
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6a.xlarge",
    "instanceFamily": "m6a",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1728,
      "monthlyUSD": 126.144
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9g.xlarge",
    "instanceFamily": "c9g",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1739,
      "monthlyUSD": 126.947
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6in.large",
    "instanceFamily": "r6in",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1743,
      "monthlyUSD": 127.239
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i-flex.xlarge",
    "instanceFamily": "c8i-flex",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.178,
      "monthlyUSD": 129.94
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i.xlarge",
    "instanceFamily": "c7i",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1785,
      "monthlyUSD": 130.305
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8g.xlarge",
    "instanceFamily": "m8g",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1795,
      "monthlyUSD": 131.035
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6gd.xlarge",
    "instanceFamily": "m6gd",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1808,
      "monthlyUSD": 131.98399999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gd.xlarge",
    "instanceFamily": "c7gd",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1814,
      "monthlyUSD": 132.422
    }
  },
  {
    "provider": "aws",
    "instanceType": "im4gn.large",
    "instanceFamily": "im4gn",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1819,
      "monthlyUSD": 132.787
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gb.large",
    "instanceFamily": "r8gb",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1822,
      "monthlyUSD": 133.006
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gn.large",
    "instanceFamily": "r8gn",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1822,
      "monthlyUSD": 133.006
    }
  },
  {
    "provider": "aws",
    "instanceType": "t2.xlarge",
    "instanceFamily": "t2",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Moderate",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1856,
      "monthlyUSD": 135.488
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7iz.large",
    "instanceFamily": "r7iz",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.186,
      "monthlyUSD": 135.78
    }
  },
  {
    "provider": "aws",
    "instanceType": "z1d.large",
    "instanceFamily": "z1d",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.186,
      "monthlyUSD": 135.78
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i.xlarge",
    "instanceFamily": "c8i",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1874,
      "monthlyUSD": 136.80200000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7i.large",
    "instanceFamily": "i7i",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1888,
      "monthlyUSD": 137.82399999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idb.large",
    "instanceFamily": "m8idb",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 16.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1909,
      "monthlyUSD": 139.357
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idn.large",
    "instanceFamily": "m8idn",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1909,
      "monthlyUSD": 139.357
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i-flex.xlarge",
    "instanceFamily": "m7i-flex",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1915,
      "monthlyUSD": 139.79500000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5d.xlarge",
    "instanceFamily": "c5d",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.192,
      "monthlyUSD": 140.16
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5.xlarge",
    "instanceFamily": "m5",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.192,
      "monthlyUSD": 140.16
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6i.xlarge",
    "instanceFamily": "m6i",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.192,
      "monthlyUSD": 140.16
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6idn.large",
    "instanceFamily": "r6idn",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1954,
      "monthlyUSD": 142.642
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8g.large",
    "instanceFamily": "x8g",
    "vCPU": 2,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1954,
      "monthlyUSD": 142.642
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9g.xlarge",
    "instanceFamily": "m9g",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.1957,
      "monthlyUSD": 142.86100000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gd.xlarge",
    "instanceFamily": "c8gd",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.196,
      "monthlyUSD": 143.08
    }
  },
  {
    "provider": "aws",
    "instanceType": "c4.xlarge",
    "instanceFamily": "c4",
    "vCPU": 4,
    "memoryGiB": 7.5,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "High",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.199,
      "monthlyUSD": 145.27
    }
  },
  {
    "provider": "aws",
    "instanceType": "m4.xlarge",
    "instanceFamily": "m4",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "High",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2,
      "monthlyUSD": 146
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i-flex.xlarge",
    "instanceFamily": "m8i-flex",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2011,
      "monthlyUSD": 146.803
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6id.xlarge",
    "instanceFamily": "c6id",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2016,
      "monthlyUSD": 147.168
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i.xlarge",
    "instanceFamily": "m7i",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2016,
      "monthlyUSD": 147.168
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6g.xlarge",
    "instanceFamily": "r6g",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2016,
      "monthlyUSD": 147.168
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6f.large",
    "instanceFamily": "g6f",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.202,
      "monthlyUSD": 147.46
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7a.xlarge",
    "instanceFamily": "c7a",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2053,
      "monthlyUSD": 149.869
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5ad.xlarge",
    "instanceFamily": "m5ad",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.206,
      "monthlyUSD": 150.38
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8azn.large",
    "instanceFamily": "m8azn",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2065,
      "monthlyUSD": 150.745
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ine.large",
    "instanceFamily": "m8ine",
    "vCPU": 2,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "3.125 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2089,
      "monthlyUSD": 152.497
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8ib.large",
    "instanceFamily": "r8ib",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 16.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2092,
      "monthlyUSD": 152.716
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8in.large",
    "instanceFamily": "r8in",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2092,
      "monthlyUSD": 152.716
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i.xlarge",
    "instanceFamily": "m8i",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2117,
      "monthlyUSD": 154.541
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9gd.xlarge",
    "instanceFamily": "c9gd",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2136,
      "monthlyUSD": 155.928
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7gd.xlarge",
    "instanceFamily": "m7gd",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2136,
      "monthlyUSD": 155.928
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7g.xlarge",
    "instanceFamily": "r7g",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2142,
      "monthlyUSD": 156.366
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8a.xlarge",
    "instanceFamily": "c8a",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2155,
      "monthlyUSD": 157.315
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5n.xlarge",
    "instanceFamily": "c5n",
    "vCPU": 4,
    "memoryGiB": 10.5,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.216,
      "monthlyUSD": 157.68
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8i.large",
    "instanceFamily": "x8i",
    "vCPU": 2,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2188,
      "monthlyUSD": 159.724
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8id.xlarge",
    "instanceFamily": "c8id",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2218,
      "monthlyUSD": 161.914
    }
  },
  {
    "provider": "aws",
    "instanceType": "i3en.large",
    "instanceFamily": "i3en",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.226,
      "monthlyUSD": 164.98000000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5d.xlarge",
    "instanceFamily": "m5d",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.226,
      "monthlyUSD": 164.98000000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5a.xlarge",
    "instanceFamily": "r5a",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.226,
      "monthlyUSD": 164.98000000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6in.xlarge",
    "instanceFamily": "c6in",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2268,
      "monthlyUSD": 165.564
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6a.xlarge",
    "instanceFamily": "r6a",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2268,
      "monthlyUSD": 165.564
    }
  },
  {
    "provider": "aws",
    "instanceType": "inf1.xlarge",
    "instanceFamily": "inf1",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.228,
      "monthlyUSD": 166.44
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6gd.xlarge",
    "instanceFamily": "r6gd",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2304,
      "monthlyUSD": 168.192
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gd.xlarge",
    "instanceFamily": "m8gd",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2306,
      "monthlyUSD": 168.338
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7a.xlarge",
    "instanceFamily": "m7a",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2318,
      "monthlyUSD": 169.214
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idb.large",
    "instanceFamily": "r8idb",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 16.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2345,
      "monthlyUSD": 171.185
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idn.large",
    "instanceFamily": "r8idn",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2345,
      "monthlyUSD": 171.185
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8g.xlarge",
    "instanceFamily": "r8g",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2356,
      "monthlyUSD": 171.988
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gb.xlarge",
    "instanceFamily": "c8gb",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 26.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.237,
      "monthlyUSD": 173.01
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gn.xlarge",
    "instanceFamily": "c8gn",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.237,
      "monthlyUSD": 173.01
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8ge.large",
    "instanceFamily": "i8ge",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2373,
      "monthlyUSD": 173.229
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6id.xlarge",
    "instanceFamily": "m6id",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2373,
      "monthlyUSD": 173.229
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6f.xlarge",
    "instanceFamily": "g6f",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2375,
      "monthlyUSD": 173.375
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5n.xlarge",
    "instanceFamily": "m5n",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.238,
      "monthlyUSD": 173.73999999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8a.xlarge",
    "instanceFamily": "m8a",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2434,
      "monthlyUSD": 177.68200000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gn.xlarge",
    "instanceFamily": "c7gn",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2496,
      "monthlyUSD": 182.208
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9gd.xlarge",
    "instanceFamily": "m9gd",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2514,
      "monthlyUSD": 183.52200000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5.xlarge",
    "instanceFamily": "r5",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.252,
      "monthlyUSD": 183.96
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6i.xlarge",
    "instanceFamily": "r6i",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.252,
      "monthlyUSD": 183.96
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7ie.large",
    "instanceFamily": "i7ie",
    "vCPU": 2,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2599,
      "monthlyUSD": 189.727
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8id.xlarge",
    "instanceFamily": "m8id",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.261,
      "monthlyUSD": 190.53
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5ad.xlarge",
    "instanceFamily": "r5ad",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.262,
      "monthlyUSD": 191.26000000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i-flex.xlarge",
    "instanceFamily": "r8i-flex",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2639,
      "monthlyUSD": 192.64700000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7i.xlarge",
    "instanceFamily": "r7i",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2646,
      "monthlyUSD": 193.15800000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "r4.xlarge",
    "instanceFamily": "r4",
    "vCPU": 4,
    "memoryGiB": 30.5,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.266,
      "monthlyUSD": 194.18
    }
  },
  {
    "provider": "aws",
    "instanceType": "t4g.2xlarge",
    "instanceFamily": "t4g",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2688,
      "monthlyUSD": 196.224
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6g.2xlarge",
    "instanceFamily": "c6g",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.272,
      "monthlyUSD": 198.56
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5dn.xlarge",
    "instanceFamily": "m5dn",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.272,
      "monthlyUSD": 198.56
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ib.xlarge",
    "instanceFamily": "c8ib",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2722,
      "monthlyUSD": 198.706
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8in.xlarge",
    "instanceFamily": "c8in",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2722,
      "monthlyUSD": 198.706
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7gd.xlarge",
    "instanceFamily": "r7gd",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2722,
      "monthlyUSD": 198.706
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i.xlarge",
    "instanceFamily": "r8i",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2778,
      "monthlyUSD": 202.79399999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6in.xlarge",
    "instanceFamily": "m6in",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2785,
      "monthlyUSD": 203.305
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5d.xlarge",
    "instanceFamily": "r5d",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.288,
      "monthlyUSD": 210.23999999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "is4gen.large",
    "instanceFamily": "is4gen",
    "vCPU": 2,
    "memoryGiB": 12,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2882,
      "monthlyUSD": 210.386
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7g.2xlarge",
    "instanceFamily": "c7g",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.29,
      "monthlyUSD": 211.7
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gb.xlarge",
    "instanceFamily": "m8gb",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 26.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.291,
      "monthlyUSD": 212.42999999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gn.xlarge",
    "instanceFamily": "m8gn",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.291,
      "monthlyUSD": 212.42999999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gd.xlarge",
    "instanceFamily": "r8gd",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.2939,
      "monthlyUSD": 214.547
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5b.xlarge",
    "instanceFamily": "r5b",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.298,
      "monthlyUSD": 217.54
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5n.xlarge",
    "instanceFamily": "r5n",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.298,
      "monthlyUSD": 217.54
    }
  },
  {
    "provider": "aws",
    "instanceType": "t3a.2xlarge",
    "instanceFamily": "t3a",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3008,
      "monthlyUSD": 219.584
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6id.xlarge",
    "instanceFamily": "r6id",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3024,
      "monthlyUSD": 220.752
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7a.xlarge",
    "instanceFamily": "r7a",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3043,
      "monthlyUSD": 222.139
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6a.2xlarge",
    "instanceFamily": "c6a",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.306,
      "monthlyUSD": 223.38
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6gd.2xlarge",
    "instanceFamily": "c6gd",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3072,
      "monthlyUSD": 224.25599999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5a.2xlarge",
    "instanceFamily": "c5a",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.308,
      "monthlyUSD": 224.84
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6g.2xlarge",
    "instanceFamily": "m6g",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.308,
      "monthlyUSD": 224.84
    }
  },
  {
    "provider": "aws",
    "instanceType": "i4g.xlarge",
    "instanceFamily": "i4g",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3089,
      "monthlyUSD": 225.497
    }
  },
  {
    "provider": "aws",
    "instanceType": "i3.xlarge",
    "instanceFamily": "i3",
    "vCPU": 4,
    "memoryGiB": 30.5,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.312,
      "monthlyUSD": 227.76
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6idn.xlarge",
    "instanceFamily": "m6idn",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3182,
      "monthlyUSD": 232.286
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8g.2xlarge",
    "instanceFamily": "c8g",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.319,
      "monthlyUSD": 232.87
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8a.xlarge",
    "instanceFamily": "r8a",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3195,
      "monthlyUSD": 233.235
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7g.2xlarge",
    "instanceFamily": "m7g",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3264,
      "monthlyUSD": 238.27200000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5zn.xlarge",
    "instanceFamily": "m5zn",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3303,
      "monthlyUSD": 241.119
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8id.xlarge",
    "instanceFamily": "r8id",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3326,
      "monthlyUSD": 242.798
    }
  },
  {
    "provider": "aws",
    "instanceType": "t3.2xlarge",
    "instanceFamily": "t3",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3328,
      "monthlyUSD": 242.944
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5dn.xlarge",
    "instanceFamily": "r5dn",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.334,
      "monthlyUSD": 243.82000000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2gd.xlarge",
    "instanceFamily": "x2gd",
    "vCPU": 4,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.334,
      "monthlyUSD": 243.82000000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ib.xlarge",
    "instanceFamily": "m8ib",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3342,
      "monthlyUSD": 243.966
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8in.xlarge",
    "instanceFamily": "m8in",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3342,
      "monthlyUSD": 243.966
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i-flex.2xlarge",
    "instanceFamily": "c7i-flex",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3392,
      "monthlyUSD": 247.616
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5.2xlarge",
    "instanceFamily": "c5",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.34,
      "monthlyUSD": 248.20000000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6i.2xlarge",
    "instanceFamily": "c6i",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.34,
      "monthlyUSD": 248.20000000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ine.xlarge",
    "instanceFamily": "c8ine",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "6.25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3402,
      "monthlyUSD": 248.346
    }
  },
  {
    "provider": "aws",
    "instanceType": "i4i.xlarge",
    "instanceFamily": "i4i",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.343,
      "monthlyUSD": 250.39000000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8g.xlarge",
    "instanceFamily": "i8g",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3432,
      "monthlyUSD": 250.536
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5ad.2xlarge",
    "instanceFamily": "c5ad",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.344,
      "monthlyUSD": 251.11999999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5a.2xlarge",
    "instanceFamily": "m5a",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.344,
      "monthlyUSD": 251.11999999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6gn.2xlarge",
    "instanceFamily": "c6gn",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3456,
      "monthlyUSD": 252.288
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6a.2xlarge",
    "instanceFamily": "m6a",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3456,
      "monthlyUSD": 252.288
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9g.2xlarge",
    "instanceFamily": "c9g",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 17 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3478,
      "monthlyUSD": 253.894
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6in.xlarge",
    "instanceFamily": "r6in",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3487,
      "monthlyUSD": 254.55100000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i-flex.2xlarge",
    "instanceFamily": "c8i-flex",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3561,
      "monthlyUSD": 259.95300000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i.2xlarge",
    "instanceFamily": "c7i",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.357,
      "monthlyUSD": 260.61
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8g.2xlarge",
    "instanceFamily": "m8g",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.359,
      "monthlyUSD": 262.07
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6gd.2xlarge",
    "instanceFamily": "m6gd",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3616,
      "monthlyUSD": 263.96799999999996
    }
  },
  {
    "provider": "aws",
    "instanceType": "inf1.2xlarge",
    "instanceFamily": "inf1",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.362,
      "monthlyUSD": 264.26
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gd.2xlarge",
    "instanceFamily": "c7gd",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3629,
      "monthlyUSD": 264.917
    }
  },
  {
    "provider": "aws",
    "instanceType": "im4gn.xlarge",
    "instanceFamily": "im4gn",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3638,
      "monthlyUSD": 265.574
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gb.xlarge",
    "instanceFamily": "r8gb",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 26.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3644,
      "monthlyUSD": 266.012
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gn.xlarge",
    "instanceFamily": "r8gn",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3644,
      "monthlyUSD": 266.012
    }
  },
  {
    "provider": "aws",
    "instanceType": "t2.2xlarge",
    "instanceFamily": "t2",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Moderate",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3712,
      "monthlyUSD": 270.976
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7iz.xlarge",
    "instanceFamily": "r7iz",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.372,
      "monthlyUSD": 271.56
    }
  },
  {
    "provider": "aws",
    "instanceType": "z1d.xlarge",
    "instanceFamily": "z1d",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.372,
      "monthlyUSD": 271.56
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i.2xlarge",
    "instanceFamily": "c8i",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3748,
      "monthlyUSD": 273.60400000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7i.xlarge",
    "instanceFamily": "i7i",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3775,
      "monthlyUSD": 275.575
    }
  },
  {
    "provider": "aws",
    "instanceType": "g4ad.xlarge",
    "instanceFamily": "g4ad",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3785,
      "monthlyUSD": 276.305
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idb.xlarge",
    "instanceFamily": "m8idb",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3819,
      "monthlyUSD": 278.78700000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idn.xlarge",
    "instanceFamily": "m8idn",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3819,
      "monthlyUSD": 278.78700000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i-flex.2xlarge",
    "instanceFamily": "m7i-flex",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.383,
      "monthlyUSD": 279.59000000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5d.2xlarge",
    "instanceFamily": "c5d",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.384,
      "monthlyUSD": 280.32
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5.2xlarge",
    "instanceFamily": "m5",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.384,
      "monthlyUSD": 280.32
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6i.2xlarge",
    "instanceFamily": "m6i",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.384,
      "monthlyUSD": 280.32
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6idn.xlarge",
    "instanceFamily": "r6idn",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3908,
      "monthlyUSD": 285.284
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8g.xlarge",
    "instanceFamily": "x8g",
    "vCPU": 4,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3908,
      "monthlyUSD": 285.284
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9g.2xlarge",
    "instanceFamily": "m9g",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 17 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3914,
      "monthlyUSD": 285.72200000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gd.2xlarge",
    "instanceFamily": "c8gd",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.3919,
      "monthlyUSD": 286.08700000000005
    }
  },
  {
    "provider": "aws",
    "instanceType": "c4.2xlarge",
    "instanceFamily": "c4",
    "vCPU": 8,
    "memoryGiB": 15,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "High",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.398,
      "monthlyUSD": 290.54
    }
  },
  {
    "provider": "aws",
    "instanceType": "m4.2xlarge",
    "instanceFamily": "m4",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "High",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4,
      "monthlyUSD": 292
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i-flex.2xlarge",
    "instanceFamily": "m8i-flex",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4022,
      "monthlyUSD": 293.606
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6id.2xlarge",
    "instanceFamily": "c6id",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4032,
      "monthlyUSD": 294.336
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i.2xlarge",
    "instanceFamily": "m7i",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4032,
      "monthlyUSD": 294.336
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6g.2xlarge",
    "instanceFamily": "r6g",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4032,
      "monthlyUSD": 294.336
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7a.2xlarge",
    "instanceFamily": "c7a",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4106,
      "monthlyUSD": 299.738
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5ad.2xlarge",
    "instanceFamily": "m5ad",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.412,
      "monthlyUSD": 300.76
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8azn.xlarge",
    "instanceFamily": "m8azn",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4129,
      "monthlyUSD": 301.417
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ine.xlarge",
    "instanceFamily": "m8ine",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "6.25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4177,
      "monthlyUSD": 304.921
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8ib.xlarge",
    "instanceFamily": "r8ib",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4184,
      "monthlyUSD": 305.432
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8in.xlarge",
    "instanceFamily": "r8in",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4184,
      "monthlyUSD": 305.432
    }
  },
  {
    "provider": "aws",
    "instanceType": "g5g.xlarge",
    "instanceFamily": "g5g",
    "vCPU": 4,
    "memoryGiB": 8,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.42,
      "monthlyUSD": 306.59999999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i.2xlarge",
    "instanceFamily": "m8i",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4234,
      "monthlyUSD": 309.082
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7gd.2xlarge",
    "instanceFamily": "m7gd",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4271,
      "monthlyUSD": 311.78299999999996
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9gd.2xlarge",
    "instanceFamily": "c9gd",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 17 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4272,
      "monthlyUSD": 311.856
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7g.2xlarge",
    "instanceFamily": "r7g",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4284,
      "monthlyUSD": 312.732
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8a.2xlarge",
    "instanceFamily": "c8a",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4311,
      "monthlyUSD": 314.703
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5n.2xlarge",
    "instanceFamily": "c5n",
    "vCPU": 8,
    "memoryGiB": 21,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.432,
      "monthlyUSD": 315.36
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8i.xlarge",
    "instanceFamily": "x8i",
    "vCPU": 4,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4377,
      "monthlyUSD": 319.52099999999996
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8id.2xlarge",
    "instanceFamily": "c8id",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4435,
      "monthlyUSD": 323.755
    }
  },
  {
    "provider": "aws",
    "instanceType": "i3en.xlarge",
    "instanceFamily": "i3en",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.452,
      "monthlyUSD": 329.96000000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5d.2xlarge",
    "instanceFamily": "m5d",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.452,
      "monthlyUSD": 329.96000000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5a.2xlarge",
    "instanceFamily": "r5a",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.452,
      "monthlyUSD": 329.96000000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6in.2xlarge",
    "instanceFamily": "c6in",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4536,
      "monthlyUSD": 331.128
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6a.2xlarge",
    "instanceFamily": "r6a",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4536,
      "monthlyUSD": 331.128
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6gd.2xlarge",
    "instanceFamily": "r6gd",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4608,
      "monthlyUSD": 336.384
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gd.2xlarge",
    "instanceFamily": "m8gd",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4613,
      "monthlyUSD": 336.74899999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7a.2xlarge",
    "instanceFamily": "m7a",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4637,
      "monthlyUSD": 338.501
    }
  },
  {
    "provider": "aws",
    "instanceType": "h1.2xlarge",
    "instanceFamily": "h1",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.468,
      "monthlyUSD": 341.64000000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idb.xlarge",
    "instanceFamily": "r8idb",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4689,
      "monthlyUSD": 342.29699999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idn.xlarge",
    "instanceFamily": "r8idn",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4689,
      "monthlyUSD": 342.29699999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8g.2xlarge",
    "instanceFamily": "r8g",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4713,
      "monthlyUSD": 344.049
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gb.2xlarge",
    "instanceFamily": "c8gb",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 33.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.474,
      "monthlyUSD": 346.02
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gn.2xlarge",
    "instanceFamily": "c8gn",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.474,
      "monthlyUSD": 346.02
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8ge.xlarge",
    "instanceFamily": "i8ge",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4746,
      "monthlyUSD": 346.458
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6id.2xlarge",
    "instanceFamily": "m6id",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4746,
      "monthlyUSD": 346.458
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6f.2xlarge",
    "instanceFamily": "g6f",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.475,
      "monthlyUSD": 346.75
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5n.2xlarge",
    "instanceFamily": "m5n",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.476,
      "monthlyUSD": 347.47999999999996
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8a.2xlarge",
    "instanceFamily": "m8a",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4869,
      "monthlyUSD": 355.437
    }
  },
  {
    "provider": "aws",
    "instanceType": "d3.xlarge",
    "instanceFamily": "d3",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.499,
      "monthlyUSD": 364.27
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gn.2xlarge",
    "instanceFamily": "c7gn",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.4992,
      "monthlyUSD": 364.416
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9gd.2xlarge",
    "instanceFamily": "m9gd",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 17 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.5028,
      "monthlyUSD": 367.04400000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5.2xlarge",
    "instanceFamily": "r5",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.504,
      "monthlyUSD": 367.92
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6i.2xlarge",
    "instanceFamily": "r6i",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.504,
      "monthlyUSD": 367.92
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7ie.xlarge",
    "instanceFamily": "i7ie",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.5198,
      "monthlyUSD": 379.454
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8id.2xlarge",
    "instanceFamily": "m8id",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.5221,
      "monthlyUSD": 381.133
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5ad.2xlarge",
    "instanceFamily": "r5ad",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.524,
      "monthlyUSD": 382.52000000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "d3en.xlarge",
    "instanceFamily": "d3en",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.526,
      "monthlyUSD": 383.98
    }
  },
  {
    "provider": "aws",
    "instanceType": "g4dn.xlarge",
    "instanceFamily": "g4dn",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.526,
      "monthlyUSD": 383.98
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i-flex.2xlarge",
    "instanceFamily": "r8i-flex",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.5279,
      "monthlyUSD": 385.367
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7i.2xlarge",
    "instanceFamily": "r7i",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.5292,
      "monthlyUSD": 386.31600000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "r4.2xlarge",
    "instanceFamily": "r4",
    "vCPU": 8,
    "memoryGiB": 61,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.532,
      "monthlyUSD": 388.36
    }
  },
  {
    "provider": "aws",
    "instanceType": "g4ad.2xlarge",
    "instanceFamily": "g4ad",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.5412,
      "monthlyUSD": 395.076
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6g.4xlarge",
    "instanceFamily": "c6g",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.544,
      "monthlyUSD": 397.12
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5dn.2xlarge",
    "instanceFamily": "m5dn",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.544,
      "monthlyUSD": 397.12
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ib.2xlarge",
    "instanceFamily": "c8ib",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 26.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.5443,
      "monthlyUSD": 397.339
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8in.2xlarge",
    "instanceFamily": "c8in",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.5443,
      "monthlyUSD": 397.339
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7gd.2xlarge",
    "instanceFamily": "r7gd",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.5443,
      "monthlyUSD": 397.339
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i.2xlarge",
    "instanceFamily": "r8i",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.5557,
      "monthlyUSD": 405.661
    }
  },
  {
    "provider": "aws",
    "instanceType": "g5g.2xlarge",
    "instanceFamily": "g5g",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.556,
      "monthlyUSD": 405.88000000000005
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6in.2xlarge",
    "instanceFamily": "m6in",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.5569,
      "monthlyUSD": 406.537
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5d.2xlarge",
    "instanceFamily": "r5d",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.576,
      "monthlyUSD": 420.47999999999996
    }
  },
  {
    "provider": "aws",
    "instanceType": "is4gen.xlarge",
    "instanceFamily": "is4gen",
    "vCPU": 4,
    "memoryGiB": 24,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.5763,
      "monthlyUSD": 420.699
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7g.4xlarge",
    "instanceFamily": "c7g",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.58,
      "monthlyUSD": 423.4
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gb.2xlarge",
    "instanceFamily": "m8gb",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 33.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.582,
      "monthlyUSD": 424.85999999999996
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gn.2xlarge",
    "instanceFamily": "m8gn",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.582,
      "monthlyUSD": 424.85999999999996
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gd.2xlarge",
    "instanceFamily": "r8gd",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.5878,
      "monthlyUSD": 429.094
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5b.2xlarge",
    "instanceFamily": "r5b",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.596,
      "monthlyUSD": 435.08
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5n.2xlarge",
    "instanceFamily": "r5n",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.596,
      "monthlyUSD": 435.08
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6id.2xlarge",
    "instanceFamily": "r6id",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6048,
      "monthlyUSD": 441.504
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7a.2xlarge",
    "instanceFamily": "r7a",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6086,
      "monthlyUSD": 444.278
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6a.4xlarge",
    "instanceFamily": "c6a",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.612,
      "monthlyUSD": 446.76
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6gd.4xlarge",
    "instanceFamily": "c6gd",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6144,
      "monthlyUSD": 448.51199999999994
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5a.4xlarge",
    "instanceFamily": "c5a",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.616,
      "monthlyUSD": 449.68
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6g.4xlarge",
    "instanceFamily": "m6g",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.616,
      "monthlyUSD": 449.68
    }
  },
  {
    "provider": "aws",
    "instanceType": "i4g.2xlarge",
    "instanceFamily": "i4g",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6178,
      "monthlyUSD": 450.994
    }
  },
  {
    "provider": "aws",
    "instanceType": "i3.2xlarge",
    "instanceFamily": "i3",
    "vCPU": 8,
    "memoryGiB": 61,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.624,
      "monthlyUSD": 455.52
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6idn.2xlarge",
    "instanceFamily": "m6idn",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6365,
      "monthlyUSD": 464.645
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8g.4xlarge",
    "instanceFamily": "c8g",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6381,
      "monthlyUSD": 465.813
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8a.2xlarge",
    "instanceFamily": "r8a",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.639,
      "monthlyUSD": 466.47
    }
  },
  {
    "provider": "aws",
    "instanceType": "vt1.3xlarge",
    "instanceFamily": "vt1",
    "vCPU": 12,
    "memoryGiB": 24,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "3.12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.65,
      "monthlyUSD": 474.5
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7g.4xlarge",
    "instanceFamily": "m7g",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6528,
      "monthlyUSD": 476.54400000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5zn.2xlarge",
    "instanceFamily": "m5zn",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6607,
      "monthlyUSD": 482.311
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8id.2xlarge",
    "instanceFamily": "r8id",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6653,
      "monthlyUSD": 485.669
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5dn.2xlarge",
    "instanceFamily": "r5dn",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.668,
      "monthlyUSD": 487.64000000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2gd.2xlarge",
    "instanceFamily": "x2gd",
    "vCPU": 8,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.668,
      "monthlyUSD": 487.64000000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ib.2xlarge",
    "instanceFamily": "m8ib",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 26.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6683,
      "monthlyUSD": 487.859
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8in.2xlarge",
    "instanceFamily": "m8in",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6683,
      "monthlyUSD": 487.859
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i-flex.4xlarge",
    "instanceFamily": "c7i-flex",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6783,
      "monthlyUSD": 495.159
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5.4xlarge",
    "instanceFamily": "c5",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.68,
      "monthlyUSD": 496.40000000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6i.4xlarge",
    "instanceFamily": "c6i",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.68,
      "monthlyUSD": 496.40000000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ine.2xlarge",
    "instanceFamily": "c8ine",
    "vCPU": 8,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6804,
      "monthlyUSD": 496.692
    }
  },
  {
    "provider": "aws",
    "instanceType": "i4i.2xlarge",
    "instanceFamily": "i4i",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.686,
      "monthlyUSD": 500.78000000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8g.2xlarge",
    "instanceFamily": "i8g",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6864,
      "monthlyUSD": 501.072
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5ad.4xlarge",
    "instanceFamily": "c5ad",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.688,
      "monthlyUSD": 502.23999999999995
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5a.4xlarge",
    "instanceFamily": "m5a",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.688,
      "monthlyUSD": 502.23999999999995
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6gn.4xlarge",
    "instanceFamily": "c6gn",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6912,
      "monthlyUSD": 504.576
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6a.4xlarge",
    "instanceFamily": "m6a",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6912,
      "monthlyUSD": 504.576
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9g.4xlarge",
    "instanceFamily": "c9g",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 17 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6955,
      "monthlyUSD": 507.71500000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6in.2xlarge",
    "instanceFamily": "r6in",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.6973,
      "monthlyUSD": 509.029
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i-flex.4xlarge",
    "instanceFamily": "c8i-flex",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.7122,
      "monthlyUSD": 519.9060000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i.4xlarge",
    "instanceFamily": "c7i",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.714,
      "monthlyUSD": 521.22
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8g.4xlarge",
    "instanceFamily": "m8g",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.7181,
      "monthlyUSD": 524.213
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6gd.4xlarge",
    "instanceFamily": "m6gd",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.7232,
      "monthlyUSD": 527.9359999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gd.4xlarge",
    "instanceFamily": "c7gd",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.7258,
      "monthlyUSD": 529.834
    }
  },
  {
    "provider": "aws",
    "instanceType": "im4gn.2xlarge",
    "instanceFamily": "im4gn",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.7276,
      "monthlyUSD": 531.148
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gb.2xlarge",
    "instanceFamily": "r8gb",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 33.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.7287,
      "monthlyUSD": 531.951
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gn.2xlarge",
    "instanceFamily": "r8gn",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.7287,
      "monthlyUSD": 531.951
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7iz.2xlarge",
    "instanceFamily": "r7iz",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.744,
      "monthlyUSD": 543.12
    }
  },
  {
    "provider": "aws",
    "instanceType": "z1d.2xlarge",
    "instanceFamily": "z1d",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.744,
      "monthlyUSD": 543.12
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i.4xlarge",
    "instanceFamily": "c8i",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.7497,
      "monthlyUSD": 547.2810000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "g3s.xlarge",
    "instanceFamily": "g3s",
    "vCPU": 4,
    "memoryGiB": 30.5,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.75,
      "monthlyUSD": 547.5
    }
  },
  {
    "provider": "aws",
    "instanceType": "g4dn.2xlarge",
    "instanceFamily": "g4dn",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.752,
      "monthlyUSD": 548.96
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7i.2xlarge",
    "instanceFamily": "i7i",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.755,
      "monthlyUSD": 551.15
    }
  },
  {
    "provider": "aws",
    "instanceType": "inf2.xlarge",
    "instanceFamily": "inf2",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.7582,
      "monthlyUSD": 553.486
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idb.2xlarge",
    "instanceFamily": "m8idb",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 26.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.7638,
      "monthlyUSD": 557.5740000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idn.2xlarge",
    "instanceFamily": "m8idn",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.7638,
      "monthlyUSD": 557.5740000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i-flex.4xlarge",
    "instanceFamily": "m7i-flex",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.7661,
      "monthlyUSD": 559.253
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5d.4xlarge",
    "instanceFamily": "c5d",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.768,
      "monthlyUSD": 560.64
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5.4xlarge",
    "instanceFamily": "m5",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.768,
      "monthlyUSD": 560.64
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6i.4xlarge",
    "instanceFamily": "m6i",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.768,
      "monthlyUSD": 560.64
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6idn.2xlarge",
    "instanceFamily": "r6idn",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.7816,
      "monthlyUSD": 570.568
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8g.2xlarge",
    "instanceFamily": "x8g",
    "vCPU": 8,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.7816,
      "monthlyUSD": 570.568
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9g.4xlarge",
    "instanceFamily": "m9g",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 17 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.7827,
      "monthlyUSD": 571.371
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gd.4xlarge",
    "instanceFamily": "c8gd",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.7838,
      "monthlyUSD": 572.1740000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c4.4xlarge",
    "instanceFamily": "c4",
    "vCPU": 16,
    "memoryGiB": 30,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "High",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.796,
      "monthlyUSD": 581.08
    }
  },
  {
    "provider": "aws",
    "instanceType": "m4.4xlarge",
    "instanceFamily": "m4",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "High",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.8,
      "monthlyUSD": 584
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i-flex.4xlarge",
    "instanceFamily": "m8i-flex",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.8044,
      "monthlyUSD": 587.212
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6.xlarge",
    "instanceFamily": "g6",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.8048,
      "monthlyUSD": 587.504
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6id.4xlarge",
    "instanceFamily": "c6id",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.8064,
      "monthlyUSD": 588.672
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i.4xlarge",
    "instanceFamily": "m7i",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.8064,
      "monthlyUSD": 588.672
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6g.4xlarge",
    "instanceFamily": "r6g",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.8064,
      "monthlyUSD": 588.672
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7a.4xlarge",
    "instanceFamily": "c7a",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.8211,
      "monthlyUSD": 599.403
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5ad.4xlarge",
    "instanceFamily": "m5ad",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.824,
      "monthlyUSD": 601.52
    }
  },
  {
    "provider": "aws",
    "instanceType": "g5g.4xlarge",
    "instanceFamily": "g5g",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.828,
      "monthlyUSD": 604.4399999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2iedn.xlarge",
    "instanceFamily": "x2iedn",
    "vCPU": 4,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.8336,
      "monthlyUSD": 608.528
    }
  },
  {
    "provider": "aws",
    "instanceType": "x1e.xlarge",
    "instanceFamily": "x1e",
    "vCPU": 4,
    "memoryGiB": 122,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.834,
      "monthlyUSD": 608.8199999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ine.2xlarge",
    "instanceFamily": "m8ine",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.8354,
      "monthlyUSD": 609.842
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8ib.2xlarge",
    "instanceFamily": "r8ib",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 26.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.8368,
      "monthlyUSD": 610.864
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8in.2xlarge",
    "instanceFamily": "r8in",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.8368,
      "monthlyUSD": 610.864
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i.4xlarge",
    "instanceFamily": "m8i",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.8467,
      "monthlyUSD": 618.091
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7gd.4xlarge",
    "instanceFamily": "m7gd",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.8543,
      "monthlyUSD": 623.639
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9gd.4xlarge",
    "instanceFamily": "c9gd",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 17 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.8544,
      "monthlyUSD": 623.712
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7g.4xlarge",
    "instanceFamily": "r7g",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.8568,
      "monthlyUSD": 625.464
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8a.4xlarge",
    "instanceFamily": "c8a",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.8622,
      "monthlyUSD": 629.406
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5n.4xlarge",
    "instanceFamily": "c5n",
    "vCPU": 16,
    "memoryGiB": 42,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.864,
      "monthlyUSD": 630.72
    }
  },
  {
    "provider": "aws",
    "instanceType": "g4ad.4xlarge",
    "instanceFamily": "g4ad",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.867,
      "monthlyUSD": 632.91
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8i.2xlarge",
    "instanceFamily": "x8i",
    "vCPU": 8,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.8753,
      "monthlyUSD": 638.9689999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8id.4xlarge",
    "instanceFamily": "c8id",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.887,
      "monthlyUSD": 647.51
    }
  },
  {
    "provider": "aws",
    "instanceType": "p2.xlarge",
    "instanceFamily": "p2",
    "vCPU": 4,
    "memoryGiB": 61,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "High",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.9,
      "monthlyUSD": 657
    }
  },
  {
    "provider": "aws",
    "instanceType": "i3en.2xlarge",
    "instanceFamily": "i3en",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.904,
      "monthlyUSD": 659.9200000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5d.4xlarge",
    "instanceFamily": "m5d",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.904,
      "monthlyUSD": 659.9200000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5a.4xlarge",
    "instanceFamily": "r5a",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.904,
      "monthlyUSD": 659.9200000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6in.4xlarge",
    "instanceFamily": "c6in",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.9072,
      "monthlyUSD": 662.256
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6a.4xlarge",
    "instanceFamily": "r6a",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.9072,
      "monthlyUSD": 662.256
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6gd.4xlarge",
    "instanceFamily": "r6gd",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.9216,
      "monthlyUSD": 672.768
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gd.4xlarge",
    "instanceFamily": "m8gd",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.9226,
      "monthlyUSD": 673.4979999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7a.4xlarge",
    "instanceFamily": "m7a",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.9274,
      "monthlyUSD": 677.002
    }
  },
  {
    "provider": "aws",
    "instanceType": "h1.4xlarge",
    "instanceFamily": "h1",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.936,
      "monthlyUSD": 683.2800000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idb.2xlarge",
    "instanceFamily": "r8idb",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 26.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.9379,
      "monthlyUSD": 684.6669999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idn.2xlarge",
    "instanceFamily": "r8idn",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.9379,
      "monthlyUSD": 684.6669999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8g.4xlarge",
    "instanceFamily": "r8g",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.9426,
      "monthlyUSD": 688.098
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gb.4xlarge",
    "instanceFamily": "c8gb",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "33.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.948,
      "monthlyUSD": 692.04
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gn.4xlarge",
    "instanceFamily": "c8gn",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.948,
      "monthlyUSD": 692.04
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8ge.2xlarge",
    "instanceFamily": "i8ge",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.9492,
      "monthlyUSD": 692.916
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6id.4xlarge",
    "instanceFamily": "m6id",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.9492,
      "monthlyUSD": 692.916
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6f.4xlarge",
    "instanceFamily": "g6f",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.95,
      "monthlyUSD": 693.5
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5n.4xlarge",
    "instanceFamily": "m5n",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.952,
      "monthlyUSD": 694.9599999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8a.4xlarge",
    "instanceFamily": "m8a",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.9738,
      "monthlyUSD": 710.874
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6.2xlarge",
    "instanceFamily": "g6",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.9776,
      "monthlyUSD": 713.648
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5zn.3xlarge",
    "instanceFamily": "m5zn",
    "vCPU": 12,
    "memoryGiB": 48,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.991,
      "monthlyUSD": 723.43
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gn.4xlarge",
    "instanceFamily": "c7gn",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.9984,
      "monthlyUSD": 728.832
    }
  },
  {
    "provider": "aws",
    "instanceType": "d3.2xlarge",
    "instanceFamily": "d3",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 0.999,
      "monthlyUSD": 729.27
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9gd.4xlarge",
    "instanceFamily": "m9gd",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 17 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.0056,
      "monthlyUSD": 734.0880000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "g5.xlarge",
    "instanceFamily": "g5",
    "vCPU": 4,
    "memoryGiB": 16,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.006,
      "monthlyUSD": 734.38
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5.4xlarge",
    "instanceFamily": "r5",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.008,
      "monthlyUSD": 735.84
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6i.4xlarge",
    "instanceFamily": "r6i",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.008,
      "monthlyUSD": 735.84
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7ie.2xlarge",
    "instanceFamily": "i7ie",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.0396,
      "monthlyUSD": 758.908
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8id.4xlarge",
    "instanceFamily": "m8id",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.0442,
      "monthlyUSD": 762.266
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5ad.4xlarge",
    "instanceFamily": "r5ad",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.048,
      "monthlyUSD": 765.0400000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "d3en.2xlarge",
    "instanceFamily": "d3en",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.051,
      "monthlyUSD": 767.2299999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i-flex.4xlarge",
    "instanceFamily": "r8i-flex",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.0558,
      "monthlyUSD": 770.734
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7i.4xlarge",
    "instanceFamily": "r7i",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.0584,
      "monthlyUSD": 772.6320000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "r4.4xlarge",
    "instanceFamily": "r4",
    "vCPU": 16,
    "memoryGiB": 122,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.064,
      "monthlyUSD": 776.72
    }
  },
  {
    "provider": "aws",
    "instanceType": "gr6f.4xlarge",
    "instanceFamily": "gr6f",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.066,
      "monthlyUSD": 778.1800000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6g.8xlarge",
    "instanceFamily": "c6g",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.088,
      "monthlyUSD": 794.24
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5dn.4xlarge",
    "instanceFamily": "m5dn",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.088,
      "monthlyUSD": 794.24
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ib.4xlarge",
    "instanceFamily": "c8ib",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 33.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.0886,
      "monthlyUSD": 794.678
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8in.4xlarge",
    "instanceFamily": "c8in",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.0886,
      "monthlyUSD": 794.678
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7gd.4xlarge",
    "instanceFamily": "r7gd",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.0886,
      "monthlyUSD": 794.678
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i.4xlarge",
    "instanceFamily": "r8i",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.1114,
      "monthlyUSD": 811.322
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6in.4xlarge",
    "instanceFamily": "m6in",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.1138,
      "monthlyUSD": 813.074
    }
  },
  {
    "provider": "aws",
    "instanceType": "z1d.3xlarge",
    "instanceFamily": "z1d",
    "vCPU": 12,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.116,
      "monthlyUSD": 814.6800000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "g3.4xlarge",
    "instanceFamily": "g3",
    "vCPU": 16,
    "memoryGiB": 122,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.14,
      "monthlyUSD": 832.1999999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5d.4xlarge",
    "instanceFamily": "r5d",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.152,
      "monthlyUSD": 840.9599999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "is4gen.2xlarge",
    "instanceFamily": "is4gen",
    "vCPU": 8,
    "memoryGiB": 48,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.1526,
      "monthlyUSD": 841.398
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7g.8xlarge",
    "instanceFamily": "c7g",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.16,
      "monthlyUSD": 846.8
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gb.4xlarge",
    "instanceFamily": "m8gb",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "33.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.164,
      "monthlyUSD": 849.7199999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gn.4xlarge",
    "instanceFamily": "m8gn",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.164,
      "monthlyUSD": 849.7199999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gd.4xlarge",
    "instanceFamily": "r8gd",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.1757,
      "monthlyUSD": 858.261
    }
  },
  {
    "provider": "aws",
    "instanceType": "inf1.6xlarge",
    "instanceFamily": "inf1",
    "vCPU": 24,
    "memoryGiB": 48,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.18,
      "monthlyUSD": 861.4
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5b.4xlarge",
    "instanceFamily": "r5b",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.192,
      "monthlyUSD": 870.16
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5n.4xlarge",
    "instanceFamily": "r5n",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.192,
      "monthlyUSD": 870.16
    }
  },
  {
    "provider": "aws",
    "instanceType": "g4dn.4xlarge",
    "instanceFamily": "g4dn",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.204,
      "monthlyUSD": 878.92
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6id.4xlarge",
    "instanceFamily": "r6id",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.2096,
      "monthlyUSD": 883.008
    }
  },
  {
    "provider": "aws",
    "instanceType": "g5.2xlarge",
    "instanceFamily": "g5",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.212,
      "monthlyUSD": 884.76
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7a.4xlarge",
    "instanceFamily": "r7a",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.2172,
      "monthlyUSD": 888.556
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6a.8xlarge",
    "instanceFamily": "c6a",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.224,
      "monthlyUSD": 893.52
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6gd.8xlarge",
    "instanceFamily": "c6gd",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.2288,
      "monthlyUSD": 897.0239999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5a.8xlarge",
    "instanceFamily": "c5a",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.232,
      "monthlyUSD": 899.36
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6g.8xlarge",
    "instanceFamily": "m6g",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.232,
      "monthlyUSD": 899.36
    }
  },
  {
    "provider": "aws",
    "instanceType": "i4g.4xlarge",
    "instanceFamily": "i4g",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.2355,
      "monthlyUSD": 901.9150000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8azn.3xlarge",
    "instanceFamily": "m8azn",
    "vCPU": 12,
    "memoryGiB": 48,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.2388,
      "monthlyUSD": 904.324
    }
  },
  {
    "provider": "aws",
    "instanceType": "i3.4xlarge",
    "instanceFamily": "i3",
    "vCPU": 16,
    "memoryGiB": 122,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.248,
      "monthlyUSD": 911.04
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6idn.4xlarge",
    "instanceFamily": "m6idn",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.273,
      "monthlyUSD": 929.29
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8g.8xlarge",
    "instanceFamily": "c8g",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.2762,
      "monthlyUSD": 931.626
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8a.4xlarge",
    "instanceFamily": "r8a",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.2781,
      "monthlyUSD": 933.013
    }
  },
  {
    "provider": "aws",
    "instanceType": "vt1.6xlarge",
    "instanceFamily": "vt1",
    "vCPU": 24,
    "memoryGiB": 48,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "6.25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.3,
      "monthlyUSD": 949
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7g.8xlarge",
    "instanceFamily": "m7g",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.3056,
      "monthlyUSD": 953.0880000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6.4xlarge",
    "instanceFamily": "g6",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.3232,
      "monthlyUSD": 965.9359999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8id.4xlarge",
    "instanceFamily": "r8id",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.3306,
      "monthlyUSD": 971.338
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5dn.4xlarge",
    "instanceFamily": "r5dn",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.336,
      "monthlyUSD": 975.2800000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2gd.4xlarge",
    "instanceFamily": "x2gd",
    "vCPU": 16,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.336,
      "monthlyUSD": 975.2800000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ib.4xlarge",
    "instanceFamily": "m8ib",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 33.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.3366,
      "monthlyUSD": 975.718
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8in.4xlarge",
    "instanceFamily": "m8in",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.3366,
      "monthlyUSD": 975.718
    }
  },
  {
    "provider": "aws",
    "instanceType": "trn1.2xlarge",
    "instanceFamily": "trn1",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.3438,
      "monthlyUSD": 980.974
    }
  },
  {
    "provider": "aws",
    "instanceType": "i3en.3xlarge",
    "instanceFamily": "i3en",
    "vCPU": 12,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.356,
      "monthlyUSD": 989.8800000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i-flex.8xlarge",
    "instanceFamily": "c7i-flex",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.3566,
      "monthlyUSD": 990.318
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6i.8xlarge",
    "instanceFamily": "c6i",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.36,
      "monthlyUSD": 992.8000000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ine.4xlarge",
    "instanceFamily": "c8ine",
    "vCPU": 16,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.3608,
      "monthlyUSD": 993.384
    }
  },
  {
    "provider": "aws",
    "instanceType": "g5g.8xlarge",
    "instanceFamily": "g5g",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.372,
      "monthlyUSD": 1001.5600000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8g.4xlarge",
    "instanceFamily": "i8g",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.3728,
      "monthlyUSD": 1002.144
    }
  },
  {
    "provider": "aws",
    "instanceType": "i4i.4xlarge",
    "instanceFamily": "i4i",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.373,
      "monthlyUSD": 1002.29
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5ad.8xlarge",
    "instanceFamily": "c5ad",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.376,
      "monthlyUSD": 1004.4799999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5a.8xlarge",
    "instanceFamily": "m5a",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.376,
      "monthlyUSD": 1004.4799999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6gn.8xlarge",
    "instanceFamily": "c6gn",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.3824,
      "monthlyUSD": 1009.152
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6a.8xlarge",
    "instanceFamily": "m6a",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.3824,
      "monthlyUSD": 1009.152
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9g.8xlarge",
    "instanceFamily": "c9g",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "17 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.391,
      "monthlyUSD": 1015.4300000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6in.4xlarge",
    "instanceFamily": "r6in",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.3946,
      "monthlyUSD": 1018.058
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8ge.3xlarge",
    "instanceFamily": "i8ge",
    "vCPU": 12,
    "memoryGiB": 96,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.4238,
      "monthlyUSD": 1039.374
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i-flex.8xlarge",
    "instanceFamily": "c8i-flex",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.4243,
      "monthlyUSD": 1039.739
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i.8xlarge",
    "instanceFamily": "c7i",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.428,
      "monthlyUSD": 1042.44
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8g.8xlarge",
    "instanceFamily": "m8g",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.4362,
      "monthlyUSD": 1048.426
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6gd.8xlarge",
    "instanceFamily": "m6gd",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.4464,
      "monthlyUSD": 1055.8719999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gd.8xlarge",
    "instanceFamily": "c7gd",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.4515,
      "monthlyUSD": 1059.595
    }
  },
  {
    "provider": "aws",
    "instanceType": "im4gn.4xlarge",
    "instanceFamily": "im4gn",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.4552,
      "monthlyUSD": 1062.296
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gb.4xlarge",
    "instanceFamily": "r8gb",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "33.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.4574,
      "monthlyUSD": 1063.902
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gn.4xlarge",
    "instanceFamily": "r8gn",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.4574,
      "monthlyUSD": 1063.902
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7iz.4xlarge",
    "instanceFamily": "r7iz",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.488,
      "monthlyUSD": 1086.24
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i.8xlarge",
    "instanceFamily": "c8i",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.4994,
      "monthlyUSD": 1094.5620000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7i.4xlarge",
    "instanceFamily": "i7i",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.5101,
      "monthlyUSD": 1102.373
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idb.4xlarge",
    "instanceFamily": "m8idb",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 33.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.5275,
      "monthlyUSD": 1115.075
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idn.4xlarge",
    "instanceFamily": "m8idn",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.5275,
      "monthlyUSD": 1115.075
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5.9xlarge",
    "instanceFamily": "c5",
    "vCPU": 36,
    "memoryGiB": 72,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.53,
      "monthlyUSD": 1116.9
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i-flex.8xlarge",
    "instanceFamily": "m7i-flex",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.5322,
      "monthlyUSD": 1118.506
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5.8xlarge",
    "instanceFamily": "m5",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.536,
      "monthlyUSD": 1121.28
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6i.8xlarge",
    "instanceFamily": "m6i",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.536,
      "monthlyUSD": 1121.28
    }
  },
  {
    "provider": "aws",
    "instanceType": "gr6.4xlarge",
    "instanceFamily": "gr6",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.5392,
      "monthlyUSD": 1123.616
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7ie.3xlarge",
    "instanceFamily": "i7ie",
    "vCPU": 12,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.5594,
      "monthlyUSD": 1138.3619999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6idn.4xlarge",
    "instanceFamily": "r6idn",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.5631,
      "monthlyUSD": 1141.0629999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8g.4xlarge",
    "instanceFamily": "x8g",
    "vCPU": 16,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.5632,
      "monthlyUSD": 1141.136
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9g.8xlarge",
    "instanceFamily": "m9g",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "17 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.5654,
      "monthlyUSD": 1142.742
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gd.8xlarge",
    "instanceFamily": "c8gd",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.5677,
      "monthlyUSD": 1144.421
    }
  },
  {
    "provider": "aws",
    "instanceType": "c4.8xlarge",
    "instanceFamily": "c4",
    "vCPU": 36,
    "memoryGiB": 60,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.591,
      "monthlyUSD": 1161.43
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i-flex.8xlarge",
    "instanceFamily": "m8i-flex",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.6088,
      "monthlyUSD": 1174.424
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6id.8xlarge",
    "instanceFamily": "c6id",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.6128,
      "monthlyUSD": 1177.344
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i.8xlarge",
    "instanceFamily": "m7i",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.6128,
      "monthlyUSD": 1177.344
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6g.8xlarge",
    "instanceFamily": "r6g",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.6128,
      "monthlyUSD": 1177.344
    }
  },
  {
    "provider": "aws",
    "instanceType": "g5.4xlarge",
    "instanceFamily": "g5",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.624,
      "monthlyUSD": 1185.52
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6g.12xlarge",
    "instanceFamily": "c6g",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.632,
      "monthlyUSD": 1191.36
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7a.8xlarge",
    "instanceFamily": "c7a",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.6422,
      "monthlyUSD": 1198.806
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5ad.8xlarge",
    "instanceFamily": "m5ad",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.648,
      "monthlyUSD": 1203.04
    }
  },
  {
    "provider": "aws",
    "instanceType": "f1.2xlarge",
    "instanceFamily": "f1",
    "vCPU": 8,
    "memoryGiB": 122,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.65,
      "monthlyUSD": 1204.5
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2iedn.2xlarge",
    "instanceFamily": "x2iedn",
    "vCPU": 8,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.6673,
      "monthlyUSD": 1217.129
    }
  },
  {
    "provider": "aws",
    "instanceType": "x1e.2xlarge",
    "instanceFamily": "x1e",
    "vCPU": 8,
    "memoryGiB": 244,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.668,
      "monthlyUSD": 1217.6399999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2iezn.2xlarge",
    "instanceFamily": "x2iezn",
    "vCPU": 8,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.668,
      "monthlyUSD": 1217.6399999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ine.4xlarge",
    "instanceFamily": "m8ine",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.6708,
      "monthlyUSD": 1219.684
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8ib.4xlarge",
    "instanceFamily": "r8ib",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 33.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.6736,
      "monthlyUSD": 1221.728
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8in.4xlarge",
    "instanceFamily": "r8in",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.6736,
      "monthlyUSD": 1221.728
    }
  },
  {
    "provider": "aws",
    "instanceType": "hpc7g.16xlarge",
    "instanceFamily": "hpc7g",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.6832,
      "monthlyUSD": 1228.736
    }
  },
  {
    "provider": "aws",
    "instanceType": "hpc7g.4xlarge",
    "instanceFamily": "hpc7g",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.6832,
      "monthlyUSD": 1228.736
    }
  },
  {
    "provider": "aws",
    "instanceType": "hpc7g.8xlarge",
    "instanceFamily": "hpc7g",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.6832,
      "monthlyUSD": 1228.736
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i.8xlarge",
    "instanceFamily": "m8i",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.6934,
      "monthlyUSD": 1236.182
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7gd.8xlarge",
    "instanceFamily": "m7gd",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.7086,
      "monthlyUSD": 1247.278
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9gd.8xlarge",
    "instanceFamily": "c9gd",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "17 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.7088,
      "monthlyUSD": 1247.424
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7g.8xlarge",
    "instanceFamily": "r7g",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.7136,
      "monthlyUSD": 1250.928
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8a.8xlarge",
    "instanceFamily": "c8a",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.7243,
      "monthlyUSD": 1258.739
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5d.9xlarge",
    "instanceFamily": "c5d",
    "vCPU": 36,
    "memoryGiB": 72,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.728,
      "monthlyUSD": 1261.44
    }
  },
  {
    "provider": "aws",
    "instanceType": "g4ad.8xlarge",
    "instanceFamily": "g4ad",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.734,
      "monthlyUSD": 1265.82
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7g.12xlarge",
    "instanceFamily": "c7g",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.74,
      "monthlyUSD": 1270.2
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8i.4xlarge",
    "instanceFamily": "x8i",
    "vCPU": 16,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.7506,
      "monthlyUSD": 1277.9379999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8id.8xlarge",
    "instanceFamily": "c8id",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.7741,
      "monthlyUSD": 1295.093
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5d.8xlarge",
    "instanceFamily": "m5d",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.808,
      "monthlyUSD": 1319.8400000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5a.8xlarge",
    "instanceFamily": "r5a",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.808,
      "monthlyUSD": 1319.8400000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6in.8xlarge",
    "instanceFamily": "c6in",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.8144,
      "monthlyUSD": 1324.512
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6a.8xlarge",
    "instanceFamily": "r6a",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.8144,
      "monthlyUSD": 1324.512
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6a.12xlarge",
    "instanceFamily": "c6a",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.836,
      "monthlyUSD": 1340.28
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6gd.12xlarge",
    "instanceFamily": "c6gd",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.8432,
      "monthlyUSD": 1345.536
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6gd.8xlarge",
    "instanceFamily": "r6gd",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.8432,
      "monthlyUSD": 1345.536
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gd.8xlarge",
    "instanceFamily": "m8gd",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.8451,
      "monthlyUSD": 1346.923
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5a.12xlarge",
    "instanceFamily": "c5a",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.848,
      "monthlyUSD": 1349.04
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6g.12xlarge",
    "instanceFamily": "m6g",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.848,
      "monthlyUSD": 1349.04
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7a.8xlarge",
    "instanceFamily": "m7a",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.8547,
      "monthlyUSD": 1353.931
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6e.xlarge",
    "instanceFamily": "g6e",
    "vCPU": 4,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.861,
      "monthlyUSD": 1358.53
    }
  },
  {
    "provider": "aws",
    "instanceType": "h1.8xlarge",
    "instanceFamily": "h1",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.872,
      "monthlyUSD": 1366.5600000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idb.4xlarge",
    "instanceFamily": "r8idb",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 33.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.8758,
      "monthlyUSD": 1369.3339999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idn.4xlarge",
    "instanceFamily": "r8idn",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.8758,
      "monthlyUSD": 1369.3339999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8g.8xlarge",
    "instanceFamily": "r8g",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.8851,
      "monthlyUSD": 1376.123
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gb.8xlarge",
    "instanceFamily": "c8gb",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "66.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.896,
      "monthlyUSD": 1384.08
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gn.8xlarge",
    "instanceFamily": "c8gn",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.896,
      "monthlyUSD": 1384.08
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6id.8xlarge",
    "instanceFamily": "m6id",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.8984,
      "monthlyUSD": 1385.832
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5n.8xlarge",
    "instanceFamily": "m5n",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.904,
      "monthlyUSD": 1389.9199999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8g.12xlarge",
    "instanceFamily": "c8g",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.9142,
      "monthlyUSD": 1397.366
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5n.9xlarge",
    "instanceFamily": "c5n",
    "vCPU": 36,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.944,
      "monthlyUSD": 1419.12
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8a.8xlarge",
    "instanceFamily": "m8a",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.9475,
      "monthlyUSD": 1421.675
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7g.12xlarge",
    "instanceFamily": "m7g",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.9584,
      "monthlyUSD": 1429.6319999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "inf2.8xlarge",
    "instanceFamily": "inf2",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.9679,
      "monthlyUSD": 1436.567
    }
  },
  {
    "provider": "aws",
    "instanceType": "f2.6xlarge",
    "instanceFamily": "f2",
    "vCPU": 24,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.98,
      "monthlyUSD": 1445.4
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5zn.6xlarge",
    "instanceFamily": "m5zn",
    "vCPU": 24,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.982,
      "monthlyUSD": 1446.86
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gn.8xlarge",
    "instanceFamily": "c7gn",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.9968,
      "monthlyUSD": 1457.664
    }
  },
  {
    "provider": "aws",
    "instanceType": "d3.4xlarge",
    "instanceFamily": "d3",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 1.998,
      "monthlyUSD": 1458.54
    }
  },
  {
    "provider": "aws",
    "instanceType": "m4.10xlarge",
    "instanceFamily": "m4",
    "vCPU": 40,
    "memoryGiB": 160,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2,
      "monthlyUSD": 1460
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9gd.8xlarge",
    "instanceFamily": "m9gd",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "17 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.0112,
      "monthlyUSD": 1468.1760000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6.8xlarge",
    "instanceFamily": "g6",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.0144,
      "monthlyUSD": 1470.5120000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5.8xlarge",
    "instanceFamily": "r5",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.016,
      "monthlyUSD": 1471.68
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6i.8xlarge",
    "instanceFamily": "r6i",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.016,
      "monthlyUSD": 1471.68
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i-flex.12xlarge",
    "instanceFamily": "c7i-flex",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.0349,
      "monthlyUSD": 1485.4769999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5.12xlarge",
    "instanceFamily": "c5",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.04,
      "monthlyUSD": 1489.2
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6i.12xlarge",
    "instanceFamily": "c6i",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.04,
      "monthlyUSD": 1489.2
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5ad.12xlarge",
    "instanceFamily": "c5ad",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.064,
      "monthlyUSD": 1506.72
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5a.12xlarge",
    "instanceFamily": "m5a",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.064,
      "monthlyUSD": 1506.72
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6gn.12xlarge",
    "instanceFamily": "c6gn",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.0736,
      "monthlyUSD": 1513.7279999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6a.12xlarge",
    "instanceFamily": "m6a",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.0736,
      "monthlyUSD": 1513.7279999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9g.12xlarge",
    "instanceFamily": "c9g",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.0866,
      "monthlyUSD": 1523.2179999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8id.8xlarge",
    "instanceFamily": "m8id",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.0883,
      "monthlyUSD": 1524.4589999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5ad.8xlarge",
    "instanceFamily": "r5ad",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.096,
      "monthlyUSD": 1530.0800000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "d3en.4xlarge",
    "instanceFamily": "d3en",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.103,
      "monthlyUSD": 1535.19
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i-flex.8xlarge",
    "instanceFamily": "r8i-flex",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.1115,
      "monthlyUSD": 1541.395
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7i.8xlarge",
    "instanceFamily": "r7i",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.1168,
      "monthlyUSD": 1545.2640000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "r4.8xlarge",
    "instanceFamily": "r4",
    "vCPU": 32,
    "memoryGiB": 244,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.128,
      "monthlyUSD": 1553.44
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i-flex.12xlarge",
    "instanceFamily": "c8i-flex",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.1365,
      "monthlyUSD": 1559.645
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i.12xlarge",
    "instanceFamily": "c7i",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.142,
      "monthlyUSD": 1563.6599999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8g.12xlarge",
    "instanceFamily": "m8g",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.1542,
      "monthlyUSD": 1572.566
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6gd.12xlarge",
    "instanceFamily": "m6gd",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.1696,
      "monthlyUSD": 1583.808
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6g.16xlarge",
    "instanceFamily": "c6g",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.176,
      "monthlyUSD": 1588.48
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6g.metal",
    "instanceFamily": "c6g",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.176,
      "monthlyUSD": 1588.48
    }
  },
  {
    "provider": "aws",
    "instanceType": "g4dn.8xlarge",
    "instanceFamily": "g4dn",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.176,
      "monthlyUSD": 1588.48
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5dn.8xlarge",
    "instanceFamily": "m5dn",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.176,
      "monthlyUSD": 1588.48
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gd.12xlarge",
    "instanceFamily": "c7gd",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.1773,
      "monthlyUSD": 1589.4289999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ib.8xlarge",
    "instanceFamily": "c8ib",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "33.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.1773,
      "monthlyUSD": 1589.4289999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8in.8xlarge",
    "instanceFamily": "c8in",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.1773,
      "monthlyUSD": 1589.4289999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7gd.8xlarge",
    "instanceFamily": "r7gd",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.1773,
      "monthlyUSD": 1589.4289999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i.8xlarge",
    "instanceFamily": "r8i",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.2227,
      "monthlyUSD": 1622.5710000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6in.8xlarge",
    "instanceFamily": "m6in",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.2277,
      "monthlyUSD": 1626.221
    }
  },
  {
    "provider": "aws",
    "instanceType": "z1d.6xlarge",
    "instanceFamily": "z1d",
    "vCPU": 24,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.232,
      "monthlyUSD": 1629.3600000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6e.2xlarge",
    "instanceFamily": "g6e",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.2421,
      "monthlyUSD": 1636.7330000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i.12xlarge",
    "instanceFamily": "c8i",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.249,
      "monthlyUSD": 1641.77
    }
  },
  {
    "provider": "aws",
    "instanceType": "g3.8xlarge",
    "instanceFamily": "g3",
    "vCPU": 32,
    "memoryGiB": 244,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.28,
      "monthlyUSD": 1664.3999999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i-flex.12xlarge",
    "instanceFamily": "m7i-flex",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.2982,
      "monthlyUSD": 1677.686
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5d.12xlarge",
    "instanceFamily": "c5d",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.304,
      "monthlyUSD": 1681.9199999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5.12xlarge",
    "instanceFamily": "m5",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.304,
      "monthlyUSD": 1681.9199999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6i.12xlarge",
    "instanceFamily": "m6i",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.304,
      "monthlyUSD": 1681.9199999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5d.8xlarge",
    "instanceFamily": "r5d",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.304,
      "monthlyUSD": 1681.9199999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "is4gen.4xlarge",
    "instanceFamily": "is4gen",
    "vCPU": 16,
    "memoryGiB": 96,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.3052,
      "monthlyUSD": 1682.796
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7g.16xlarge",
    "instanceFamily": "c7g",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.32,
      "monthlyUSD": 1693.6
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7g.metal",
    "instanceFamily": "c7g",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.32,
      "monthlyUSD": 1693.6
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gb.8xlarge",
    "instanceFamily": "m8gb",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "66.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.328,
      "monthlyUSD": 1699.4399999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gn.8xlarge",
    "instanceFamily": "m8gn",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.328,
      "monthlyUSD": 1699.4399999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9g.12xlarge",
    "instanceFamily": "m9g",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.3482,
      "monthlyUSD": 1714.186
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gd.8xlarge",
    "instanceFamily": "r8gd",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.3514,
      "monthlyUSD": 1716.522
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gd.12xlarge",
    "instanceFamily": "c8gd",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.3515,
      "monthlyUSD": 1716.595
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5b.8xlarge",
    "instanceFamily": "r5b",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.384,
      "monthlyUSD": 1740.32
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5n.8xlarge",
    "instanceFamily": "r5n",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.384,
      "monthlyUSD": 1740.32
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i-flex.12xlarge",
    "instanceFamily": "m8i-flex",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.4132,
      "monthlyUSD": 1761.6359999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6id.12xlarge",
    "instanceFamily": "c6id",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.4192,
      "monthlyUSD": 1766.016
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i.12xlarge",
    "instanceFamily": "m7i",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.4192,
      "monthlyUSD": 1766.016
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6g.12xlarge",
    "instanceFamily": "r6g",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.4192,
      "monthlyUSD": 1766.016
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6id.8xlarge",
    "instanceFamily": "r6id",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.4192,
      "monthlyUSD": 1766.016
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7a.8xlarge",
    "instanceFamily": "r7a",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.4344,
      "monthlyUSD": 1777.112
    }
  },
  {
    "provider": "aws",
    "instanceType": "gr6.8xlarge",
    "instanceFamily": "gr6",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.4464,
      "monthlyUSD": 1785.872
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6a.16xlarge",
    "instanceFamily": "c6a",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.448,
      "monthlyUSD": 1787.04
    }
  },
  {
    "provider": "aws",
    "instanceType": "g5.8xlarge",
    "instanceFamily": "g5",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.448,
      "monthlyUSD": 1787.04
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6gd.16xlarge",
    "instanceFamily": "c6gd",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.4576,
      "monthlyUSD": 1794.0479999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6gd.metal",
    "instanceFamily": "c6gd",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.4576,
      "monthlyUSD": 1794.0479999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7a.12xlarge",
    "instanceFamily": "c7a",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.4634,
      "monthlyUSD": 1798.282
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5a.16xlarge",
    "instanceFamily": "c5a",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.464,
      "monthlyUSD": 1798.72
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6g.16xlarge",
    "instanceFamily": "m6g",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.464,
      "monthlyUSD": 1798.72
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6g.metal",
    "instanceFamily": "m6g",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.464,
      "monthlyUSD": 1798.72
    }
  },
  {
    "provider": "aws",
    "instanceType": "i4g.8xlarge",
    "instanceFamily": "i4g",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.471,
      "monthlyUSD": 1803.8300000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5ad.12xlarge",
    "instanceFamily": "m5ad",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.472,
      "monthlyUSD": 1804.56
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8azn.6xlarge",
    "instanceFamily": "m8azn",
    "vCPU": 24,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.4775,
      "monthlyUSD": 1808.575
    }
  },
  {
    "provider": "aws",
    "instanceType": "i3.8xlarge",
    "instanceFamily": "i3",
    "vCPU": 32,
    "memoryGiB": 244,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.496,
      "monthlyUSD": 1822.08
    }
  },
  {
    "provider": "aws",
    "instanceType": "g7.2xlarge",
    "instanceFamily": "g7",
    "vCPU": 8,
    "memoryGiB": 32,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "60 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.52,
      "monthlyUSD": 1839.6
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i.12xlarge",
    "instanceFamily": "m8i",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.5402,
      "monthlyUSD": 1854.346
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6idn.8xlarge",
    "instanceFamily": "m6idn",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.5459,
      "monthlyUSD": 1858.507
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8g.16xlarge",
    "instanceFamily": "c8g",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.5523,
      "monthlyUSD": 1863.1789999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8a.8xlarge",
    "instanceFamily": "r8a",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.5562,
      "monthlyUSD": 1866.026
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7gd.12xlarge",
    "instanceFamily": "m7gd",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.5628,
      "monthlyUSD": 1870.844
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9gd.12xlarge",
    "instanceFamily": "c9gd",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.5632,
      "monthlyUSD": 1871.1360000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7g.12xlarge",
    "instanceFamily": "r7g",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.5704,
      "monthlyUSD": 1876.3919999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8a.12xlarge",
    "instanceFamily": "c8a",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.5865,
      "monthlyUSD": 1888.145
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7g.16xlarge",
    "instanceFamily": "m7g",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.6112,
      "monthlyUSD": 1906.1760000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7g.metal",
    "instanceFamily": "m7g",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.6112,
      "monthlyUSD": 1906.1760000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8id.12xlarge",
    "instanceFamily": "c8id",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.6611,
      "monthlyUSD": 1942.6029999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8id.8xlarge",
    "instanceFamily": "r8id",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.6611,
      "monthlyUSD": 1942.6029999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5dn.8xlarge",
    "instanceFamily": "r5dn",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.672,
      "monthlyUSD": 1950.5600000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2gd.8xlarge",
    "instanceFamily": "x2gd",
    "vCPU": 32,
    "memoryGiB": 512,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.672,
      "monthlyUSD": 1950.5600000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ib.8xlarge",
    "instanceFamily": "m8ib",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "33.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.6733,
      "monthlyUSD": 1951.5089999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8in.8xlarge",
    "instanceFamily": "m8in",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.6733,
      "monthlyUSD": 1951.5089999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "i3en.6xlarge",
    "instanceFamily": "i3en",
    "vCPU": 24,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.712,
      "monthlyUSD": 1979.7600000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5d.12xlarge",
    "instanceFamily": "m5d",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.712,
      "monthlyUSD": 1979.7600000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5a.12xlarge",
    "instanceFamily": "r5a",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.712,
      "monthlyUSD": 1979.7600000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i-flex.16xlarge",
    "instanceFamily": "c7i-flex",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.7132,
      "monthlyUSD": 1980.636
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6i.16xlarge",
    "instanceFamily": "c6i",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.72,
      "monthlyUSD": 1985.6000000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6in.12xlarge",
    "instanceFamily": "c6in",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.7216,
      "monthlyUSD": 1986.768
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ine.8xlarge",
    "instanceFamily": "c8ine",
    "vCPU": 32,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.7216,
      "monthlyUSD": 1986.768
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6a.12xlarge",
    "instanceFamily": "r6a",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.7216,
      "monthlyUSD": 1986.768
    }
  },
  {
    "provider": "aws",
    "instanceType": "g5g.16xlarge",
    "instanceFamily": "g5g",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.744,
      "monthlyUSD": 2003.1200000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "g5g.metal",
    "instanceFamily": "g5g",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.744,
      "monthlyUSD": 2003.1200000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8g.8xlarge",
    "instanceFamily": "i8g",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.7456,
      "monthlyUSD": 2004.288
    }
  },
  {
    "provider": "aws",
    "instanceType": "i4i.8xlarge",
    "instanceFamily": "i4i",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.746,
      "monthlyUSD": 2004.58
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5ad.16xlarge",
    "instanceFamily": "c5ad",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.752,
      "monthlyUSD": 2008.9599999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5a.16xlarge",
    "instanceFamily": "m5a",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.752,
      "monthlyUSD": 2008.9599999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6gn.16xlarge",
    "instanceFamily": "c6gn",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.7648,
      "monthlyUSD": 2018.304
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6a.16xlarge",
    "instanceFamily": "m6a",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.7648,
      "monthlyUSD": 2018.304
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6gd.12xlarge",
    "instanceFamily": "r6gd",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.7648,
      "monthlyUSD": 2018.304
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gd.12xlarge",
    "instanceFamily": "m8gd",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.7677,
      "monthlyUSD": 2020.421
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9g.16xlarge",
    "instanceFamily": "c9g",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "34 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.7821,
      "monthlyUSD": 2030.9329999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7a.12xlarge",
    "instanceFamily": "m7a",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.7821,
      "monthlyUSD": 2030.9329999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6in.8xlarge",
    "instanceFamily": "r6in",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.7893,
      "monthlyUSD": 2036.1889999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8g.12xlarge",
    "instanceFamily": "r8g",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.8277,
      "monthlyUSD": 2064.221
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gb.12xlarge",
    "instanceFamily": "c8gb",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.844,
      "monthlyUSD": 2076.12
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gn.12xlarge",
    "instanceFamily": "c8gn",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "150 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.844,
      "monthlyUSD": 2076.12
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8ge.6xlarge",
    "instanceFamily": "i8ge",
    "vCPU": 24,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.8476,
      "monthlyUSD": 2078.748
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6id.12xlarge",
    "instanceFamily": "m6id",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.8476,
      "monthlyUSD": 2078.748
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i-flex.16xlarge",
    "instanceFamily": "c8i-flex",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.8486,
      "monthlyUSD": 2079.478
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i.16xlarge",
    "instanceFamily": "c7i",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.856,
      "monthlyUSD": 2084.88
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5n.12xlarge",
    "instanceFamily": "m5n",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.856,
      "monthlyUSD": 2084.88
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8g.16xlarge",
    "instanceFamily": "m8g",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.8723,
      "monthlyUSD": 2096.779
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6gd.16xlarge",
    "instanceFamily": "m6gd",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.8928,
      "monthlyUSD": 2111.7439999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6gd.metal",
    "instanceFamily": "m6gd",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.8928,
      "monthlyUSD": 2111.7439999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gd.16xlarge",
    "instanceFamily": "c7gd",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.903,
      "monthlyUSD": 2119.19
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gd.metal",
    "instanceFamily": "c7gd",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.903,
      "monthlyUSD": 2119.19
    }
  },
  {
    "provider": "aws",
    "instanceType": "im4gn.8xlarge",
    "instanceFamily": "im4gn",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.9103,
      "monthlyUSD": 2124.519
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gb.8xlarge",
    "instanceFamily": "r8gb",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "66.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.9149,
      "monthlyUSD": 2127.877
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gn.8xlarge",
    "instanceFamily": "r8gn",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.9149,
      "monthlyUSD": 2127.877
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8a.12xlarge",
    "instanceFamily": "m8a",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.9213,
      "monthlyUSD": 2132.549
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7iz.8xlarge",
    "instanceFamily": "r7iz",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.976,
      "monthlyUSD": 2172.48
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gn.12xlarge",
    "instanceFamily": "c7gn",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "150 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.9952,
      "monthlyUSD": 2186.496
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i.16xlarge",
    "instanceFamily": "c8i",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 2.9987,
      "monthlyUSD": 2189.051
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6e.4xlarge",
    "instanceFamily": "g6e",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.0042,
      "monthlyUSD": 2193.066
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9gd.12xlarge",
    "instanceFamily": "m9gd",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.0168,
      "monthlyUSD": 2202.264
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7i.8xlarge",
    "instanceFamily": "i7i",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.0202,
      "monthlyUSD": 2204.746
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5.12xlarge",
    "instanceFamily": "r5",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.024,
      "monthlyUSD": 2207.52
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6i.12xlarge",
    "instanceFamily": "r6i",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.024,
      "monthlyUSD": 2207.52
    }
  },
  {
    "provider": "aws",
    "instanceType": "g7.4xlarge",
    "instanceFamily": "g7",
    "vCPU": 16,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "60 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.0421,
      "monthlyUSD": 2220.733
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idb.8xlarge",
    "instanceFamily": "m8idb",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "33.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.055,
      "monthlyUSD": 2230.15
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idn.8xlarge",
    "instanceFamily": "m8idn",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.055,
      "monthlyUSD": 2230.15
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5.18xlarge",
    "instanceFamily": "c5",
    "vCPU": 72,
    "memoryGiB": 144,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.06,
      "monthlyUSD": 2233.8
    }
  },
  {
    "provider": "aws",
    "instanceType": "p3.2xlarge",
    "instanceFamily": "p3",
    "vCPU": 8,
    "memoryGiB": 61,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.06,
      "monthlyUSD": 2233.8
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i-flex.16xlarge",
    "instanceFamily": "m7i-flex",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.0643,
      "monthlyUSD": 2236.939
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5.16xlarge",
    "instanceFamily": "m5",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.072,
      "monthlyUSD": 2242.56
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6i.16xlarge",
    "instanceFamily": "m6i",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.072,
      "monthlyUSD": 2242.56
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7ie.6xlarge",
    "instanceFamily": "i7ie",
    "vCPU": 24,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.1188,
      "monthlyUSD": 2276.7239999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6idn.8xlarge",
    "instanceFamily": "r6idn",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.1262,
      "monthlyUSD": 2282.1259999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8g.8xlarge",
    "instanceFamily": "x8g",
    "vCPU": 32,
    "memoryGiB": 512,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.1264,
      "monthlyUSD": 2282.272
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9g.16xlarge",
    "instanceFamily": "m9g",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "34 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.1309,
      "monthlyUSD": 2285.557
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8id.12xlarge",
    "instanceFamily": "m8id",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.1325,
      "monthlyUSD": 2286.725
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gd.16xlarge",
    "instanceFamily": "c8gd",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.1354,
      "monthlyUSD": 2288.842
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5ad.12xlarge",
    "instanceFamily": "r5ad",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.144,
      "monthlyUSD": 2295.12
    }
  },
  {
    "provider": "aws",
    "instanceType": "d3en.6xlarge",
    "instanceFamily": "d3en",
    "vCPU": 24,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.154,
      "monthlyUSD": 2302.42
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i-flex.12xlarge",
    "instanceFamily": "r8i-flex",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.1673,
      "monthlyUSD": 2312.129
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7i.12xlarge",
    "instanceFamily": "r7i",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.1752,
      "monthlyUSD": 2317.8959999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "m4.16xlarge",
    "instanceFamily": "m4",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.2,
      "monthlyUSD": 2336
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i-flex.16xlarge",
    "instanceFamily": "m8i-flex",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.2176,
      "monthlyUSD": 2348.848
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6id.16xlarge",
    "instanceFamily": "c6id",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.2256,
      "monthlyUSD": 2354.688
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i.16xlarge",
    "instanceFamily": "m7i",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.2256,
      "monthlyUSD": 2354.688
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6g.16xlarge",
    "instanceFamily": "r6g",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.2256,
      "monthlyUSD": 2354.688
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6g.metal",
    "instanceFamily": "r6g",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.2256,
      "monthlyUSD": 2354.688
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5dn.12xlarge",
    "instanceFamily": "m5dn",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.264,
      "monthlyUSD": 2382.72
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ib.12xlarge",
    "instanceFamily": "c8ib",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.2659,
      "monthlyUSD": 2384.107
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8in.12xlarge",
    "instanceFamily": "c8in",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.2659,
      "monthlyUSD": 2384.107
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7gd.12xlarge",
    "instanceFamily": "r7gd",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.2659,
      "monthlyUSD": 2384.107
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7a.16xlarge",
    "instanceFamily": "c7a",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.2845,
      "monthlyUSD": 2397.685
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5ad.16xlarge",
    "instanceFamily": "m5ad",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.296,
      "monthlyUSD": 2406.08
    }
  },
  {
    "provider": "aws",
    "instanceType": "f1.4xlarge",
    "instanceFamily": "f1",
    "vCPU": 16,
    "memoryGiB": 244,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.3,
      "monthlyUSD": 2409
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i.12xlarge",
    "instanceFamily": "r8i",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.3341,
      "monthlyUSD": 2433.893
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2iedn.4xlarge",
    "instanceFamily": "x2iedn",
    "vCPU": 16,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.3345,
      "monthlyUSD": 2434.185
    }
  },
  {
    "provider": "aws",
    "instanceType": "x1e.4xlarge",
    "instanceFamily": "x1e",
    "vCPU": 16,
    "memoryGiB": 488,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.336,
      "monthlyUSD": 2435.2799999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2iezn.4xlarge",
    "instanceFamily": "x2iezn",
    "vCPU": 16,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.336,
      "monthlyUSD": 2435.2799999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6in.12xlarge",
    "instanceFamily": "m6in",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.3415,
      "monthlyUSD": 2439.295
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ine.8xlarge",
    "instanceFamily": "m8ine",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.3416,
      "monthlyUSD": 2439.368
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8ib.8xlarge",
    "instanceFamily": "r8ib",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "33.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.3472,
      "monthlyUSD": 2443.456
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8in.8xlarge",
    "instanceFamily": "r8in",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.3472,
      "monthlyUSD": 2443.456
    }
  },
  {
    "provider": "aws",
    "instanceType": "g7e.2xlarge",
    "instanceFamily": "g7e",
    "vCPU": 8,
    "memoryGiB": 64,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.3631,
      "monthlyUSD": 2455.063
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i.16xlarge",
    "instanceFamily": "m8i",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.3869,
      "monthlyUSD": 2472.437
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6.16xlarge",
    "instanceFamily": "g6",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.3968,
      "monthlyUSD": 2479.6639999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7gd.16xlarge",
    "instanceFamily": "m7gd",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.4171,
      "monthlyUSD": 2494.483
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7gd.metal",
    "instanceFamily": "m7gd",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.4171,
      "monthlyUSD": 2494.483
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9gd.16xlarge",
    "instanceFamily": "c9gd",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "34 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.4176,
      "monthlyUSD": 2494.848
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7g.16xlarge",
    "instanceFamily": "r7g",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.4272,
      "monthlyUSD": 2501.856
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7g.metal",
    "instanceFamily": "r7g",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.4272,
      "monthlyUSD": 2501.856
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8a.16xlarge",
    "instanceFamily": "c8a",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.4486,
      "monthlyUSD": 2517.478
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5d.18xlarge",
    "instanceFamily": "c5d",
    "vCPU": 72,
    "memoryGiB": 144,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.456,
      "monthlyUSD": 2522.88
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5d.12xlarge",
    "instanceFamily": "r5d",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.456,
      "monthlyUSD": 2522.88
    }
  },
  {
    "provider": "aws",
    "instanceType": "g4ad.16xlarge",
    "instanceFamily": "g4ad",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.468,
      "monthlyUSD": 2531.64
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gb.12xlarge",
    "instanceFamily": "m8gb",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.492,
      "monthlyUSD": 2549.16
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gn.12xlarge",
    "instanceFamily": "m8gn",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "150 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.492,
      "monthlyUSD": 2549.16
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8i.8xlarge",
    "instanceFamily": "x8i",
    "vCPU": 32,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "15 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.5013,
      "monthlyUSD": 2555.949
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gd.12xlarge",
    "instanceFamily": "r8gd",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.527,
      "monthlyUSD": 2574.71
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8id.16xlarge",
    "instanceFamily": "c8id",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.5482,
      "monthlyUSD": 2590.186
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5b.12xlarge",
    "instanceFamily": "r5b",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.576,
      "monthlyUSD": 2610.48
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5n.12xlarge",
    "instanceFamily": "r5n",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.576,
      "monthlyUSD": 2610.48
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5d.16xlarge",
    "instanceFamily": "m5d",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.616,
      "monthlyUSD": 2639.6800000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5a.16xlarge",
    "instanceFamily": "r5a",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.616,
      "monthlyUSD": 2639.6800000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6in.16xlarge",
    "instanceFamily": "c6in",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.6288,
      "monthlyUSD": 2649.024
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6a.16xlarge",
    "instanceFamily": "r6a",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.6288,
      "monthlyUSD": 2649.024
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6id.12xlarge",
    "instanceFamily": "r6id",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.6288,
      "monthlyUSD": 2649.024
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7a.12xlarge",
    "instanceFamily": "r7a",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "18.75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.6516,
      "monthlyUSD": 2665.668
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6a.24xlarge",
    "instanceFamily": "c6a",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.672,
      "monthlyUSD": 2680.56
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6gd.16xlarge",
    "instanceFamily": "r6gd",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.6864,
      "monthlyUSD": 2691.072
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6gd.metal",
    "instanceFamily": "r6gd",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.6864,
      "monthlyUSD": 2691.072
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gd.16xlarge",
    "instanceFamily": "m8gd",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.6902,
      "monthlyUSD": 2693.846
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5a.24xlarge",
    "instanceFamily": "c5a",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.696,
      "monthlyUSD": 2698.08
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7a.16xlarge",
    "instanceFamily": "m7a",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.7094,
      "monthlyUSD": 2707.862
    }
  },
  {
    "provider": "aws",
    "instanceType": "h1.16xlarge",
    "instanceFamily": "h1",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.744,
      "monthlyUSD": 2733.1200000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idb.8xlarge",
    "instanceFamily": "r8idb",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "33.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.7515,
      "monthlyUSD": 2738.5950000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idn.8xlarge",
    "instanceFamily": "r8idn",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.7515,
      "monthlyUSD": 2738.5950000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8g.16xlarge",
    "instanceFamily": "r8g",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.7702,
      "monthlyUSD": 2752.246
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gb.16xlarge",
    "instanceFamily": "c8gb",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "133.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.792,
      "monthlyUSD": 2768.16
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gn.16xlarge",
    "instanceFamily": "c8gn",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.792,
      "monthlyUSD": 2768.16
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6id.16xlarge",
    "instanceFamily": "m6id",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.7968,
      "monthlyUSD": 2771.664
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5n.16xlarge",
    "instanceFamily": "m5n",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.808,
      "monthlyUSD": 2779.8399999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6idn.12xlarge",
    "instanceFamily": "m6idn",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.8189,
      "monthlyUSD": 2787.797
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8g.24xlarge",
    "instanceFamily": "c8g",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.8285,
      "monthlyUSD": 2794.805
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8g.metal-24xl",
    "instanceFamily": "c8g",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.8285,
      "monthlyUSD": 2794.805
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8a.12xlarge",
    "instanceFamily": "r8a",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.8342,
      "monthlyUSD": 2798.966
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5n.18xlarge",
    "instanceFamily": "c5n",
    "vCPU": 72,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.888,
      "monthlyUSD": 2838.24
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5n.metal",
    "instanceFamily": "c5n",
    "vCPU": 72,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.888,
      "monthlyUSD": 2838.24
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8a.16xlarge",
    "instanceFamily": "m8a",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.895,
      "monthlyUSD": 2843.35
    }
  },
  {
    "provider": "aws",
    "instanceType": "g4dn.12xlarge",
    "instanceFamily": "g4dn",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.912,
      "monthlyUSD": 2855.7599999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "f2.12xlarge",
    "instanceFamily": "f2",
    "vCPU": 48,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.96,
      "monthlyUSD": 2890.8
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5zn.12xlarge",
    "instanceFamily": "m5zn",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.9641,
      "monthlyUSD": 2893.793
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5zn.metal",
    "instanceFamily": "m5zn",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.9641,
      "monthlyUSD": 2893.793
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8id.12xlarge",
    "instanceFamily": "r8id",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.9917,
      "monthlyUSD": 2913.941
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gn.16xlarge",
    "instanceFamily": "c7gn",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.9936,
      "monthlyUSD": 2915.328
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7gn.metal",
    "instanceFamily": "c7gn",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.9936,
      "monthlyUSD": 2915.328
    }
  },
  {
    "provider": "aws",
    "instanceType": "d3.8xlarge",
    "instanceFamily": "d3",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.9955,
      "monthlyUSD": 2916.7149999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "g7e.4xlarge",
    "instanceFamily": "g7e",
    "vCPU": 16,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 3.9982,
      "monthlyUSD": 2918.686
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5dn.12xlarge",
    "instanceFamily": "r5dn",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.008,
      "monthlyUSD": 2925.84
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2gd.12xlarge",
    "instanceFamily": "x2gd",
    "vCPU": 48,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.008,
      "monthlyUSD": 2925.84
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ib.12xlarge",
    "instanceFamily": "m8ib",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.0099,
      "monthlyUSD": 2927.227
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8in.12xlarge",
    "instanceFamily": "m8in",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.0099,
      "monthlyUSD": 2927.227
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9gd.16xlarge",
    "instanceFamily": "m9gd",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "34 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.0224,
      "monthlyUSD": 2936.3520000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5.16xlarge",
    "instanceFamily": "r5",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.032,
      "monthlyUSD": 2943.36
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6i.16xlarge",
    "instanceFamily": "r6i",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.032,
      "monthlyUSD": 2943.36
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5.24xlarge",
    "instanceFamily": "c5",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.08,
      "monthlyUSD": 2978.4
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5.metal",
    "instanceFamily": "c5",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.08,
      "monthlyUSD": 2978.4
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6i.24xlarge",
    "instanceFamily": "c6i",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.08,
      "monthlyUSD": 2978.4
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ine.12xlarge",
    "instanceFamily": "c8ine",
    "vCPU": 48,
    "memoryGiB": 96,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.0824,
      "monthlyUSD": 2980.152
    }
  },
  {
    "provider": "aws",
    "instanceType": "g7.8xlarge",
    "instanceFamily": "g7",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "80 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.0862,
      "monthlyUSD": 2982.926
    }
  },
  {
    "provider": "aws",
    "instanceType": "g5.16xlarge",
    "instanceFamily": "g5",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.096,
      "monthlyUSD": 2990.08
    }
  },
  {
    "provider": "aws",
    "instanceType": "i4i.12xlarge",
    "instanceFamily": "i4i",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "28.12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.118,
      "monthlyUSD": 3006.1400000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8g.12xlarge",
    "instanceFamily": "i8g",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 28.12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.1184,
      "monthlyUSD": 3006.4320000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5ad.24xlarge",
    "instanceFamily": "c5ad",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.128,
      "monthlyUSD": 3013.44
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5a.24xlarge",
    "instanceFamily": "m5a",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.128,
      "monthlyUSD": 3013.44
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6a.24xlarge",
    "instanceFamily": "m6a",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.1472,
      "monthlyUSD": 3027.4559999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9g.24xlarge",
    "instanceFamily": "c9g",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.1731,
      "monthlyUSD": 3046.363
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8id.16xlarge",
    "instanceFamily": "m8id",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.1766,
      "monthlyUSD": 3048.9179999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6in.12xlarge",
    "instanceFamily": "r6in",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.1839,
      "monthlyUSD": 3054.2470000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5ad.16xlarge",
    "instanceFamily": "r5ad",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "12 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.192,
      "monthlyUSD": 3060.1600000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "d3en.8xlarge",
    "instanceFamily": "d3en",
    "vCPU": 32,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.2058,
      "monthlyUSD": 3070.234
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i-flex.16xlarge",
    "instanceFamily": "r8i-flex",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.223,
      "monthlyUSD": 3082.79
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7i.16xlarge",
    "instanceFamily": "r7i",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.2336,
      "monthlyUSD": 3090.5280000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "r4.16xlarge",
    "instanceFamily": "r4",
    "vCPU": 64,
    "memoryGiB": 488,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.256,
      "monthlyUSD": 3106.88
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i.24xlarge",
    "instanceFamily": "c7i",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.284,
      "monthlyUSD": 3127.3199999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i.metal-24xl",
    "instanceFamily": "c7i",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.284,
      "monthlyUSD": 3127.3199999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8g.24xlarge",
    "instanceFamily": "m8g",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.3085,
      "monthlyUSD": 3145.2050000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8g.metal-24xl",
    "instanceFamily": "m8g",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.3085,
      "monthlyUSD": 3145.2050000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "g4dn.16xlarge",
    "instanceFamily": "g4dn",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.352,
      "monthlyUSD": 3176.96
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5dn.16xlarge",
    "instanceFamily": "m5dn",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.352,
      "monthlyUSD": 3176.96
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ib.16xlarge",
    "instanceFamily": "c8ib",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "66.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.3546,
      "monthlyUSD": 3178.8579999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8in.16xlarge",
    "instanceFamily": "c8in",
    "vCPU": 64,
    "memoryGiB": 128,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.3546,
      "monthlyUSD": 3178.8579999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7gd.16xlarge",
    "instanceFamily": "r7gd",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.3546,
      "monthlyUSD": 3178.8579999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7gd.metal",
    "instanceFamily": "r7gd",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.3546,
      "monthlyUSD": 3178.8579999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gb.12xlarge",
    "instanceFamily": "r8gb",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.3723,
      "monthlyUSD": 3191.779
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gn.12xlarge",
    "instanceFamily": "r8gn",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "150 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.3723,
      "monthlyUSD": 3191.779
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i.16xlarge",
    "instanceFamily": "r8i",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.4454,
      "monthlyUSD": 3245.1420000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6in.16xlarge",
    "instanceFamily": "m6in",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.4554,
      "monthlyUSD": 3252.442
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7iz.12xlarge",
    "instanceFamily": "r7iz",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.464,
      "monthlyUSD": 3258.7200000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "z1d.12xlarge",
    "instanceFamily": "z1d",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.464,
      "monthlyUSD": 3258.7200000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "z1d.metal",
    "instanceFamily": "z1d",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.464,
      "monthlyUSD": 3258.7200000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i.24xlarge",
    "instanceFamily": "c8i",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.4981,
      "monthlyUSD": 3283.613
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6e.8xlarge",
    "instanceFamily": "g6e",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.5286,
      "monthlyUSD": 3305.878
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7i.12xlarge",
    "instanceFamily": "i7i",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 28 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.5302,
      "monthlyUSD": 3307.046
    }
  },
  {
    "provider": "aws",
    "instanceType": "g3.16xlarge",
    "instanceFamily": "g3",
    "vCPU": 64,
    "memoryGiB": 488,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.56,
      "monthlyUSD": 3328.7999999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idb.12xlarge",
    "instanceFamily": "m8idb",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.5826,
      "monthlyUSD": 3345.2980000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idn.12xlarge",
    "instanceFamily": "m8idn",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.5826,
      "monthlyUSD": 3345.2980000000002
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6.12xlarge",
    "instanceFamily": "g6",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.6016,
      "monthlyUSD": 3359.168
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5d.24xlarge",
    "instanceFamily": "c5d",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.608,
      "monthlyUSD": 3363.8399999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "c5d.metal",
    "instanceFamily": "c5d",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.608,
      "monthlyUSD": 3363.8399999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5.24xlarge",
    "instanceFamily": "m5",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.608,
      "monthlyUSD": 3363.8399999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5.metal",
    "instanceFamily": "m5",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.608,
      "monthlyUSD": 3363.8399999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6i.24xlarge",
    "instanceFamily": "m6i",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.608,
      "monthlyUSD": 3363.8399999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5d.16xlarge",
    "instanceFamily": "r5d",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.608,
      "monthlyUSD": 3363.8399999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "is4gen.8xlarge",
    "instanceFamily": "is4gen",
    "vCPU": 32,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.6104,
      "monthlyUSD": 3365.592
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gb.16xlarge",
    "instanceFamily": "m8gb",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "133.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.656,
      "monthlyUSD": 3398.8799999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gn.16xlarge",
    "instanceFamily": "m8gn",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.656,
      "monthlyUSD": 3398.8799999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6idn.12xlarge",
    "instanceFamily": "r6idn",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.6894,
      "monthlyUSD": 3423.262
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8g.12xlarge",
    "instanceFamily": "x8g",
    "vCPU": 48,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.6896,
      "monthlyUSD": 3423.4080000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9g.24xlarge",
    "instanceFamily": "m9g",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.6963,
      "monthlyUSD": 3428.299
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gd.16xlarge",
    "instanceFamily": "r8gd",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.7027,
      "monthlyUSD": 3432.971
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gd.24xlarge",
    "instanceFamily": "c8gd",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.703,
      "monthlyUSD": 3433.19
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gd.metal-24xl",
    "instanceFamily": "c8gd",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.703,
      "monthlyUSD": 3433.19
    }
  },
  {
    "provider": "aws",
    "instanceType": "inf1.24xlarge",
    "instanceFamily": "inf1",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.721,
      "monthlyUSD": 3446.33
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5b.16xlarge",
    "instanceFamily": "r5b",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.768,
      "monthlyUSD": 3480.64
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5n.16xlarge",
    "instanceFamily": "r5n",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.768,
      "monthlyUSD": 3480.64
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6id.24xlarge",
    "instanceFamily": "c6id",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.8384,
      "monthlyUSD": 3532.032
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i.24xlarge",
    "instanceFamily": "m7i",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.8384,
      "monthlyUSD": 3532.032
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i.metal-24xl",
    "instanceFamily": "m7i",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.8384,
      "monthlyUSD": 3532.032
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6id.16xlarge",
    "instanceFamily": "r6id",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.8384,
      "monthlyUSD": 3532.032
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7a.16xlarge",
    "instanceFamily": "r7a",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.8688,
      "monthlyUSD": 3554.224
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6a.32xlarge",
    "instanceFamily": "c6a",
    "vCPU": 128,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.896,
      "monthlyUSD": 3574.08
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7a.24xlarge",
    "instanceFamily": "c7a",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.9267,
      "monthlyUSD": 3596.4910000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "i4g.16xlarge",
    "instanceFamily": "i4g",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.9421,
      "monthlyUSD": 3607.733
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5ad.24xlarge",
    "instanceFamily": "m5ad",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.944,
      "monthlyUSD": 3609.12
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8azn.12xlarge",
    "instanceFamily": "m8azn",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.955,
      "monthlyUSD": 3617.15
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8azn.metal-12xl",
    "instanceFamily": "m8azn",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.955,
      "monthlyUSD": 3617.15
    }
  },
  {
    "provider": "aws",
    "instanceType": "i3.16xlarge",
    "instanceFamily": "i3",
    "vCPU": 64,
    "memoryGiB": 488,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.992,
      "monthlyUSD": 3644.16
    }
  },
  {
    "provider": "aws",
    "instanceType": "i3.metal",
    "instanceFamily": "i3",
    "vCPU": 64,
    "memoryGiB": 488,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 4.992,
      "monthlyUSD": 3644.16
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2iezn.6xlarge",
    "instanceFamily": "x2iezn",
    "vCPU": 24,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.004,
      "monthlyUSD": 3652.9199999999996
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ine.12xlarge",
    "instanceFamily": "m8ine",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.0124,
      "monthlyUSD": 3659.052
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8ib.12xlarge",
    "instanceFamily": "r8ib",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.0208,
      "monthlyUSD": 3665.184
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8in.12xlarge",
    "instanceFamily": "r8in",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.0208,
      "monthlyUSD": 3665.184
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i.24xlarge",
    "instanceFamily": "m8i",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.0803,
      "monthlyUSD": 3708.619
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6idn.16xlarge",
    "instanceFamily": "m6idn",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.0918,
      "monthlyUSD": 3717.014
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8a.16xlarge",
    "instanceFamily": "r8a",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.1123,
      "monthlyUSD": 3731.9790000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9gd.24xlarge",
    "instanceFamily": "c9gd",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.1264,
      "monthlyUSD": 3742.2720000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8a.24xlarge",
    "instanceFamily": "c8a",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.173,
      "monthlyUSD": 3776.29
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8a.metal-24xl",
    "instanceFamily": "c8a",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.173,
      "monthlyUSD": 3776.29
    }
  },
  {
    "provider": "aws",
    "instanceType": "vt1.24xlarge",
    "instanceFamily": "vt1",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.2,
      "monthlyUSD": 3796
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8i.12xlarge",
    "instanceFamily": "x8i",
    "vCPU": 48,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "22.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.2519,
      "monthlyUSD": 3833.887
    }
  },
  {
    "provider": "aws",
    "instanceType": "g7e.8xlarge",
    "instanceFamily": "g7e",
    "vCPU": 32,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.2682,
      "monthlyUSD": 3845.786
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8id.24xlarge",
    "instanceFamily": "c8id",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.3222,
      "monthlyUSD": 3885.2059999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8id.16xlarge",
    "instanceFamily": "r8id",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.3222,
      "monthlyUSD": 3885.2059999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5dn.16xlarge",
    "instanceFamily": "r5dn",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.344,
      "monthlyUSD": 3901.1200000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2gd.16xlarge",
    "instanceFamily": "x2gd",
    "vCPU": 64,
    "memoryGiB": 1024,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.344,
      "monthlyUSD": 3901.1200000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2gd.metal",
    "instanceFamily": "x2gd",
    "vCPU": 64,
    "memoryGiB": 1024,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.344,
      "monthlyUSD": 3901.1200000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ib.16xlarge",
    "instanceFamily": "m8ib",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "66.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.3466,
      "monthlyUSD": 3903.0179999999996
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8in.16xlarge",
    "instanceFamily": "m8in",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.3466,
      "monthlyUSD": 3903.0179999999996
    }
  },
  {
    "provider": "aws",
    "instanceType": "i3en.12xlarge",
    "instanceFamily": "i3en",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.424,
      "monthlyUSD": 3959.5200000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5d.24xlarge",
    "instanceFamily": "m5d",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.424,
      "monthlyUSD": 3959.5200000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5d.metal",
    "instanceFamily": "m5d",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.424,
      "monthlyUSD": 3959.5200000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5a.24xlarge",
    "instanceFamily": "r5a",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.424,
      "monthlyUSD": 3959.5200000000004
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6i.32xlarge",
    "instanceFamily": "c6i",
    "vCPU": 128,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.44,
      "monthlyUSD": 3971.2000000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6i.metal",
    "instanceFamily": "c6i",
    "vCPU": 128,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.44,
      "monthlyUSD": 3971.2000000000003
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6in.24xlarge",
    "instanceFamily": "c6in",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "150 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.4432,
      "monthlyUSD": 3973.536
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6a.24xlarge",
    "instanceFamily": "r6a",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.4432,
      "monthlyUSD": 3973.536
    }
  },
  {
    "provider": "aws",
    "instanceType": "i4i.16xlarge",
    "instanceFamily": "i4i",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.491,
      "monthlyUSD": 4008.43
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8g.16xlarge",
    "instanceFamily": "i8g",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.4912,
      "monthlyUSD": 4008.576
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6a.32xlarge",
    "instanceFamily": "m6a",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.5296,
      "monthlyUSD": 4036.608
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gd.24xlarge",
    "instanceFamily": "m8gd",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.5354,
      "monthlyUSD": 4040.842
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gd.metal-24xl",
    "instanceFamily": "m8gd",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.5354,
      "monthlyUSD": 4040.842
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7a.24xlarge",
    "instanceFamily": "m7a",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.5642,
      "monthlyUSD": 4061.8659999999995
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6in.16xlarge",
    "instanceFamily": "r6in",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.5786,
      "monthlyUSD": 4072.3779999999997
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idb.12xlarge",
    "instanceFamily": "r8idb",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.6273,
      "monthlyUSD": 4107.929
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idn.12xlarge",
    "instanceFamily": "r8idn",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.6273,
      "monthlyUSD": 4107.929
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8g.24xlarge",
    "instanceFamily": "r8g",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.6554,
      "monthlyUSD": 4128.442
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8g.metal-24xl",
    "instanceFamily": "r8g",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.6554,
      "monthlyUSD": 4128.442
    }
  },
  {
    "provider": "aws",
    "instanceType": "g5.12xlarge",
    "instanceFamily": "g5",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.672,
      "monthlyUSD": 4140.5599999999995
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gb.24xlarge",
    "instanceFamily": "c8gb",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.688,
      "monthlyUSD": 4152.24
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gb.metal-24xl",
    "instanceFamily": "c8gb",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.688,
      "monthlyUSD": 4152.24
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gn.24xlarge",
    "instanceFamily": "c8gn",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.688,
      "monthlyUSD": 4152.24
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gn.metal-24xl",
    "instanceFamily": "c8gn",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.688,
      "monthlyUSD": 4152.24
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8ge.12xlarge",
    "instanceFamily": "i8ge",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.6952,
      "monthlyUSD": 4157.496
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6id.24xlarge",
    "instanceFamily": "m6id",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.6952,
      "monthlyUSD": 4157.496
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5n.24xlarge",
    "instanceFamily": "m5n",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.712,
      "monthlyUSD": 4169.76
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5n.metal",
    "instanceFamily": "m5n",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.712,
      "monthlyUSD": 4169.76
    }
  },
  {
    "provider": "aws",
    "instanceType": "im4gn.16xlarge",
    "instanceFamily": "im4gn",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.8207,
      "monthlyUSD": 4249.111
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gb.16xlarge",
    "instanceFamily": "r8gb",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "133.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.8298,
      "monthlyUSD": 4255.754
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gn.16xlarge",
    "instanceFamily": "r8gn",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.8298,
      "monthlyUSD": 4255.754
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8a.24xlarge",
    "instanceFamily": "m8a",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.8426,
      "monthlyUSD": 4265.098
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8a.metal-24xl",
    "instanceFamily": "m8a",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.8426,
      "monthlyUSD": 4265.098
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7iz.16xlarge",
    "instanceFamily": "r7iz",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.952,
      "monthlyUSD": 4344.96
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7iz.metal-16xl",
    "instanceFamily": "r7iz",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.952,
      "monthlyUSD": 4344.96
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i.32xlarge",
    "instanceFamily": "c8i",
    "vCPU": 128,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 5.9974,
      "monthlyUSD": 4378.102
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9gd.24xlarge",
    "instanceFamily": "m9gd",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.0336,
      "monthlyUSD": 4404.528
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7i.16xlarge",
    "instanceFamily": "i7i",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.0403,
      "monthlyUSD": 4409.419
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5.24xlarge",
    "instanceFamily": "r5",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.048,
      "monthlyUSD": 4415.04
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5.metal",
    "instanceFamily": "r5",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.048,
      "monthlyUSD": 4415.04
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6i.24xlarge",
    "instanceFamily": "r6i",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.048,
      "monthlyUSD": 4415.04
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idb.16xlarge",
    "instanceFamily": "m8idb",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "66.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.1101,
      "monthlyUSD": 4460.3730000000005
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idn.16xlarge",
    "instanceFamily": "m8idn",
    "vCPU": 64,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.1101,
      "monthlyUSD": 4460.3730000000005
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6i.32xlarge",
    "instanceFamily": "m6i",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.144,
      "monthlyUSD": 4485.12
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6i.metal",
    "instanceFamily": "m6i",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.144,
      "monthlyUSD": 4485.12
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7ie.12xlarge",
    "instanceFamily": "i7ie",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.2376,
      "monthlyUSD": 4553.447999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6idn.16xlarge",
    "instanceFamily": "r6idn",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.2525,
      "monthlyUSD": 4564.325000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8g.16xlarge",
    "instanceFamily": "x8g",
    "vCPU": 64,
    "memoryGiB": 1024,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.2528,
      "monthlyUSD": 4564.544
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8id.24xlarge",
    "instanceFamily": "m8id",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.265,
      "monthlyUSD": 4573.45
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5ad.24xlarge",
    "instanceFamily": "r5ad",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.288,
      "monthlyUSD": 4590.24
    }
  },
  {
    "provider": "aws",
    "instanceType": "d3en.12xlarge",
    "instanceFamily": "d3en",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.3086,
      "monthlyUSD": 4605.278
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7i.24xlarge",
    "instanceFamily": "r7i",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.3504,
      "monthlyUSD": 4635.7919999999995
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7i.metal-24xl",
    "instanceFamily": "r7i",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.3504,
      "monthlyUSD": 4635.7919999999995
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6id.32xlarge",
    "instanceFamily": "c6id",
    "vCPU": 128,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.4512,
      "monthlyUSD": 4709.376
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6id.metal",
    "instanceFamily": "c6id",
    "vCPU": 128,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.4512,
      "monthlyUSD": 4709.376
    }
  },
  {
    "provider": "aws",
    "instanceType": "inf2.24xlarge",
    "instanceFamily": "inf2",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.4906,
      "monthlyUSD": 4738.138
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5dn.24xlarge",
    "instanceFamily": "m5dn",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.528,
      "monthlyUSD": 4765.44
    }
  },
  {
    "provider": "aws",
    "instanceType": "m5dn.metal",
    "instanceFamily": "m5dn",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.528,
      "monthlyUSD": 4765.44
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ib.24xlarge",
    "instanceFamily": "c8ib",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.5318,
      "monthlyUSD": 4768.214
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8in.24xlarge",
    "instanceFamily": "c8in",
    "vCPU": 96,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "150 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.5318,
      "monthlyUSD": 4768.214
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7a.32xlarge",
    "instanceFamily": "c7a",
    "vCPU": 128,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.569,
      "monthlyUSD": 4795.37
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i.24xlarge",
    "instanceFamily": "r8i",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.6682,
      "monthlyUSD": 4867.786
    }
  },
  {
    "provider": "aws",
    "instanceType": "x1.16xlarge",
    "instanceFamily": "x1",
    "vCPU": 64,
    "memoryGiB": 976,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.669,
      "monthlyUSD": 4868.37
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2idn.16xlarge",
    "instanceFamily": "x2idn",
    "vCPU": 64,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.669,
      "monthlyUSD": 4868.37
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2iedn.8xlarge",
    "instanceFamily": "x2iedn",
    "vCPU": 32,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.669,
      "monthlyUSD": 4868.37
    }
  },
  {
    "provider": "aws",
    "instanceType": "x1e.8xlarge",
    "instanceFamily": "x1e",
    "vCPU": 32,
    "memoryGiB": 976,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.672,
      "monthlyUSD": 4870.5599999999995
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2iezn.8xlarge",
    "instanceFamily": "x2iezn",
    "vCPU": 32,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.672,
      "monthlyUSD": 4870.5599999999995
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6.24xlarge",
    "instanceFamily": "g6",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.6752,
      "monthlyUSD": 4872.896
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6in.24xlarge",
    "instanceFamily": "m6in",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "150 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.683,
      "monthlyUSD": 4878.59
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8ib.16xlarge",
    "instanceFamily": "r8ib",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "66.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.6944,
      "monthlyUSD": 4886.912
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8in.16xlarge",
    "instanceFamily": "r8in",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.6944,
      "monthlyUSD": 4886.912
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i.32xlarge",
    "instanceFamily": "m8i",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.7738,
      "monthlyUSD": 4944.874
    }
  },
  {
    "provider": "aws",
    "instanceType": "p5.4xlarge",
    "instanceFamily": "p5",
    "vCPU": 16,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.88,
      "monthlyUSD": 5022.4
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5d.24xlarge",
    "instanceFamily": "r5d",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.912,
      "monthlyUSD": 5045.76
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5d.metal",
    "instanceFamily": "r5d",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.912,
      "monthlyUSD": 5045.76
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gb.24xlarge",
    "instanceFamily": "m8gb",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.984,
      "monthlyUSD": 5098.32
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gn.24xlarge",
    "instanceFamily": "m8gn",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.984,
      "monthlyUSD": 5098.32
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gn.metal-24xl",
    "instanceFamily": "m8gn",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 6.984,
      "monthlyUSD": 5098.32
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8i.16xlarge",
    "instanceFamily": "x8i",
    "vCPU": 64,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "30 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.0026,
      "monthlyUSD": 5111.898
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gd.24xlarge",
    "instanceFamily": "r8gd",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.0541,
      "monthlyUSD": 5149.493
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gd.metal-24xl",
    "instanceFamily": "r8gd",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.0541,
      "monthlyUSD": 5149.493
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8id.32xlarge",
    "instanceFamily": "c8id",
    "vCPU": 128,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.0963,
      "monthlyUSD": 5180.299
    }
  },
  {
    "provider": "aws",
    "instanceType": "g7.12xlarge",
    "instanceFamily": "g7",
    "vCPU": 48,
    "memoryGiB": 192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "175 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.1283,
      "monthlyUSD": 5203.659000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5b.24xlarge",
    "instanceFamily": "r5b",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.152,
      "monthlyUSD": 5220.96
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5b.metal",
    "instanceFamily": "r5b",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.152,
      "monthlyUSD": 5220.96
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5n.24xlarge",
    "instanceFamily": "r5n",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.152,
      "monthlyUSD": 5220.96
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5n.metal",
    "instanceFamily": "r5n",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.152,
      "monthlyUSD": 5220.96
    }
  },
  {
    "provider": "aws",
    "instanceType": "p2.8xlarge",
    "instanceFamily": "p2",
    "vCPU": 32,
    "memoryGiB": 488,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.2,
      "monthlyUSD": 5256
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6in.32xlarge",
    "instanceFamily": "c6in",
    "vCPU": 128,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.2576,
      "monthlyUSD": 5298.048
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6in.metal",
    "instanceFamily": "c6in",
    "vCPU": 128,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.2576,
      "monthlyUSD": 5298.048
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6a.32xlarge",
    "instanceFamily": "r6a",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.2576,
      "monthlyUSD": 5298.048
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6id.24xlarge",
    "instanceFamily": "r6id",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.2576,
      "monthlyUSD": 5298.048
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7a.24xlarge",
    "instanceFamily": "r7a",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "37.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.3032,
      "monthlyUSD": 5331.336
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6a.48xlarge",
    "instanceFamily": "c6a",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.344,
      "monthlyUSD": 5361.12
    }
  },
  {
    "provider": "aws",
    "instanceType": "c6a.metal",
    "instanceFamily": "c6a",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.344,
      "monthlyUSD": 5361.12
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7a.32xlarge",
    "instanceFamily": "m7a",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.4189,
      "monthlyUSD": 5415.797
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idb.16xlarge",
    "instanceFamily": "r8idb",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "66.66 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.503,
      "monthlyUSD": 5477.1900000000005
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idn.16xlarge",
    "instanceFamily": "r8idn",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.503,
      "monthlyUSD": 5477.1900000000005
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6e.16xlarge",
    "instanceFamily": "g6e",
    "vCPU": 64,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "35 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.5772,
      "monthlyUSD": 5531.356000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6id.32xlarge",
    "instanceFamily": "m6id",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.5936,
      "monthlyUSD": 5543.328
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6id.metal",
    "instanceFamily": "m6id",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.5936,
      "monthlyUSD": 5543.328
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6idn.24xlarge",
    "instanceFamily": "m6idn",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "150 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.6378,
      "monthlyUSD": 5575.594
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8g.48xlarge",
    "instanceFamily": "c8g",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.657,
      "monthlyUSD": 5589.61
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8g.metal-48xl",
    "instanceFamily": "c8g",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.657,
      "monthlyUSD": 5589.61
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8a.24xlarge",
    "instanceFamily": "r8a",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.6685,
      "monthlyUSD": 5598.005
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8a.metal-24xl",
    "instanceFamily": "r8a",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.6685,
      "monthlyUSD": 5598.005
    }
  },
  {
    "provider": "aws",
    "instanceType": "g4dn.metal",
    "instanceFamily": "g4dn",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.824,
      "monthlyUSD": 5711.5199999999995
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8id.24xlarge",
    "instanceFamily": "r8id",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 7.9834,
      "monthlyUSD": 5827.882
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5dn.24xlarge",
    "instanceFamily": "r5dn",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.016,
      "monthlyUSD": 5851.68
    }
  },
  {
    "provider": "aws",
    "instanceType": "r5dn.metal",
    "instanceFamily": "r5dn",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.016,
      "monthlyUSD": 5851.68
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ib.24xlarge",
    "instanceFamily": "m8ib",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.0198,
      "monthlyUSD": 5854.454
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8in.24xlarge",
    "instanceFamily": "m8in",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "150 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.0198,
      "monthlyUSD": 5854.454
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6i.32xlarge",
    "instanceFamily": "r6i",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.064,
      "monthlyUSD": 5886.72
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6i.metal",
    "instanceFamily": "r6i",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.064,
      "monthlyUSD": 5886.72
    }
  },
  {
    "provider": "aws",
    "instanceType": "g5.24xlarge",
    "instanceFamily": "g5",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.144,
      "monthlyUSD": 5945.12
    }
  },
  {
    "provider": "aws",
    "instanceType": "i4i.24xlarge",
    "instanceFamily": "i4i",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "56.25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.2368,
      "monthlyUSD": 6012.8640000000005
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8g.24xlarge",
    "instanceFamily": "i8g",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 56.25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.2368,
      "monthlyUSD": 6012.8640000000005
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8g.metal-24xl",
    "instanceFamily": "i8g",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 56.25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.2368,
      "monthlyUSD": 6012.8640000000005
    }
  },
  {
    "provider": "aws",
    "instanceType": "g7e.12xlarge",
    "instanceFamily": "g7e",
    "vCPU": 48,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.2861,
      "monthlyUSD": 6048.852999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6a.48xlarge",
    "instanceFamily": "m6a",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.2944,
      "monthlyUSD": 6054.911999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6a.metal",
    "instanceFamily": "m6a",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.2944,
      "monthlyUSD": 6054.911999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9g.48xlarge",
    "instanceFamily": "c9g",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.3462,
      "monthlyUSD": 6092.726
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9g.metal-48xl",
    "instanceFamily": "c9g",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.3462,
      "monthlyUSD": 6092.726
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8id.32xlarge",
    "instanceFamily": "m8id",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.3533,
      "monthlyUSD": 6097.909000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6in.24xlarge",
    "instanceFamily": "r6in",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "150 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.3678,
      "monthlyUSD": 6108.494000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8ge.18xlarge",
    "instanceFamily": "i8ge",
    "vCPU": 72,
    "memoryGiB": 576,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "112.5 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.5428,
      "monthlyUSD": 6236.244
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i.48xlarge",
    "instanceFamily": "c7i",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.568,
      "monthlyUSD": 6254.639999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7i.metal-48xl",
    "instanceFamily": "c7i",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.568,
      "monthlyUSD": 6254.639999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8g.48xlarge",
    "instanceFamily": "m8g",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.617,
      "monthlyUSD": 6290.410000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8g.metal-48xl",
    "instanceFamily": "m8g",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.617,
      "monthlyUSD": 6290.410000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ib.32xlarge",
    "instanceFamily": "c8ib",
    "vCPU": 128,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "133.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.7091,
      "monthlyUSD": 6357.642999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8in.32xlarge",
    "instanceFamily": "c8in",
    "vCPU": 128,
    "memoryGiB": 256,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.7091,
      "monthlyUSD": 6357.642999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gb.24xlarge",
    "instanceFamily": "r8gb",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.7446,
      "monthlyUSD": 6383.558
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gn.24xlarge",
    "instanceFamily": "r8gn",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.7446,
      "monthlyUSD": 6383.558
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gn.metal-24xl",
    "instanceFamily": "r8gn",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.7446,
      "monthlyUSD": 6383.558
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i.32xlarge",
    "instanceFamily": "r8i",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.8909,
      "monthlyUSD": 6490.357
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6in.32xlarge",
    "instanceFamily": "m6in",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.9107,
      "monthlyUSD": 6504.811000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6in.metal",
    "instanceFamily": "m6in",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.9107,
      "monthlyUSD": 6504.811000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i.48xlarge",
    "instanceFamily": "c8i",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.9962,
      "monthlyUSD": 6567.226
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i.metal-48xl",
    "instanceFamily": "c8i",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 8.9962,
      "monthlyUSD": 6567.226
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7i.24xlarge",
    "instanceFamily": "i7i",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 56.25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.0605,
      "monthlyUSD": 6614.165
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7i.metal-24xl",
    "instanceFamily": "i7i",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 56.25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.0605,
      "monthlyUSD": 6614.165
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idb.24xlarge",
    "instanceFamily": "m8idb",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.1651,
      "monthlyUSD": 6690.523
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idn.24xlarge",
    "instanceFamily": "m8idn",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "150 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.1651,
      "monthlyUSD": 6690.523
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7ie.18xlarge",
    "instanceFamily": "i7ie",
    "vCPU": 72,
    "memoryGiB": 576,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.3564,
      "monthlyUSD": 6830.1720000000005
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6idn.24xlarge",
    "instanceFamily": "r6idn",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "150 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.3787,
      "monthlyUSD": 6846.451
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8g.24xlarge",
    "instanceFamily": "x8g",
    "vCPU": 96,
    "memoryGiB": 1536,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.3792,
      "monthlyUSD": 6846.816000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8g.metal-24xl",
    "instanceFamily": "x8g",
    "vCPU": 96,
    "memoryGiB": 1536,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.3792,
      "monthlyUSD": 6846.816000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9g.48xlarge",
    "instanceFamily": "m9g",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.3926,
      "monthlyUSD": 6856.598
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9g.metal-48xl",
    "instanceFamily": "m9g",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.3926,
      "monthlyUSD": 6856.598
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gd.48xlarge",
    "instanceFamily": "c8gd",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.4061,
      "monthlyUSD": 6866.453
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gd.metal-48xl",
    "instanceFamily": "c8gd",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.4061,
      "monthlyUSD": 6866.453
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i.48xlarge",
    "instanceFamily": "m7i",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.6768,
      "monthlyUSD": 7064.064
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7i.metal-48xl",
    "instanceFamily": "m7i",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.6768,
      "monthlyUSD": 7064.064
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6id.32xlarge",
    "instanceFamily": "r6id",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.6768,
      "monthlyUSD": 7064.064
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6id.metal",
    "instanceFamily": "r6id",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.6768,
      "monthlyUSD": 7064.064
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7a.32xlarge",
    "instanceFamily": "r7a",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.7376,
      "monthlyUSD": 7108.448
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7a.48xlarge",
    "instanceFamily": "c7a",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.8534,
      "monthlyUSD": 7192.982000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c7a.metal-48xl",
    "instanceFamily": "c7a",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.8534,
      "monthlyUSD": 7192.982000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8azn.24xlarge",
    "instanceFamily": "m8azn",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.9101,
      "monthlyUSD": 7234.373
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8azn.metal-24xl",
    "instanceFamily": "m8azn",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 9.9101,
      "monthlyUSD": 7234.373
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2idn.24xlarge",
    "instanceFamily": "x2idn",
    "vCPU": 96,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.0035,
      "monthlyUSD": 7302.555
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2iezn.12xlarge",
    "instanceFamily": "x2iezn",
    "vCPU": 48,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.008,
      "monthlyUSD": 7305.839999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2iezn.metal",
    "instanceFamily": "x2iezn",
    "vCPU": 48,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.008,
      "monthlyUSD": 7305.839999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8ib.24xlarge",
    "instanceFamily": "r8ib",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.0416,
      "monthlyUSD": 7330.368
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8in.24xlarge",
    "instanceFamily": "r8in",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "150 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.0416,
      "monthlyUSD": 7330.368
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i.48xlarge",
    "instanceFamily": "m8i",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.1606,
      "monthlyUSD": 7417.238
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i.metal-48xl",
    "instanceFamily": "m8i",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.1606,
      "monthlyUSD": 7417.238
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6idn.32xlarge",
    "instanceFamily": "m6idn",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.1837,
      "monthlyUSD": 7434.101
    }
  },
  {
    "provider": "aws",
    "instanceType": "m6idn.metal",
    "instanceFamily": "m6idn",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.1837,
      "monthlyUSD": 7434.101
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9gd.48xlarge",
    "instanceFamily": "c9gd",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.2528,
      "monthlyUSD": 7484.544000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c9gd.metal-48xl",
    "instanceFamily": "c9gd",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.2528,
      "monthlyUSD": 7484.544000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8a.48xlarge",
    "instanceFamily": "c8a",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.3459,
      "monthlyUSD": 7552.5070000000005
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8a.metal-48xl",
    "instanceFamily": "c8a",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.3459,
      "monthlyUSD": 7552.5070000000005
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6e.12xlarge",
    "instanceFamily": "g6e",
    "vCPU": 48,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.4926,
      "monthlyUSD": 7659.598
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8i.24xlarge",
    "instanceFamily": "x8i",
    "vCPU": 96,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "40 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.5038,
      "monthlyUSD": 7667.774
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8id.48xlarge",
    "instanceFamily": "c8id",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.6445,
      "monthlyUSD": 7770.485000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8id.metal-48xl",
    "instanceFamily": "c8id",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.6445,
      "monthlyUSD": 7770.485000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8id.32xlarge",
    "instanceFamily": "r8id",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.6445,
      "monthlyUSD": 7770.485000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ib.32xlarge",
    "instanceFamily": "m8ib",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "133.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.6931,
      "monthlyUSD": 7805.963
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8in.32xlarge",
    "instanceFamily": "m8in",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.6931,
      "monthlyUSD": 7805.963
    }
  },
  {
    "provider": "aws",
    "instanceType": "i3en.24xlarge",
    "instanceFamily": "i3en",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.848,
      "monthlyUSD": 7919.040000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "i3en.metal",
    "instanceFamily": "i3en",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.848,
      "monthlyUSD": 7919.040000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6a.48xlarge",
    "instanceFamily": "r6a",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.8864,
      "monthlyUSD": 7947.072
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6a.metal",
    "instanceFamily": "r6a",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.8864,
      "monthlyUSD": 7947.072
    }
  },
  {
    "provider": "aws",
    "instanceType": "i4i.metal",
    "instanceFamily": "i4i",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.982,
      "monthlyUSD": 8016.86
    }
  },
  {
    "provider": "aws",
    "instanceType": "i4i.32xlarge",
    "instanceFamily": "i4i",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 10.9824,
      "monthlyUSD": 8017.152
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gd.48xlarge",
    "instanceFamily": "m8gd",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.0707,
      "monthlyUSD": 8081.611
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gd.metal-48xl",
    "instanceFamily": "m8gd",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.0707,
      "monthlyUSD": 8081.611
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7a.48xlarge",
    "instanceFamily": "m7a",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.1283,
      "monthlyUSD": 8123.659
    }
  },
  {
    "provider": "aws",
    "instanceType": "m7a.metal-48xl",
    "instanceFamily": "m7a",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.1283,
      "monthlyUSD": 8123.659
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6in.32xlarge",
    "instanceFamily": "r6in",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.1571,
      "monthlyUSD": 8144.683
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6in.metal",
    "instanceFamily": "r6in",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.1571,
      "monthlyUSD": 8144.683
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idb.24xlarge",
    "instanceFamily": "r8idb",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.2546,
      "monthlyUSD": 8215.858
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idn.24xlarge",
    "instanceFamily": "r8idn",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "150 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.2546,
      "monthlyUSD": 8215.858
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8g.48xlarge",
    "instanceFamily": "r8g",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.3107,
      "monthlyUSD": 8256.811
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8g.metal-48xl",
    "instanceFamily": "r8g",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.3107,
      "monthlyUSD": 8256.811
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gb.48xlarge",
    "instanceFamily": "c8gb",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.376,
      "monthlyUSD": 8304.48
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gb.metal-48xl",
    "instanceFamily": "c8gb",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.376,
      "monthlyUSD": 8304.48
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gn.48xlarge",
    "instanceFamily": "c8gn",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "600 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.376,
      "monthlyUSD": 8304.48
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8gn.metal-48xl",
    "instanceFamily": "c8gn",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "600 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.376,
      "monthlyUSD": 8304.48
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8ge.24xlarge",
    "instanceFamily": "i8ge",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "150 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.3904,
      "monthlyUSD": 8314.992
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8ge.metal-24xl",
    "instanceFamily": "i8ge",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "150 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.3904,
      "monthlyUSD": 8314.992
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8a.48xlarge",
    "instanceFamily": "m8a",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.6851,
      "monthlyUSD": 8530.123
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8a.metal-48xl",
    "instanceFamily": "m8a",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.6851,
      "monthlyUSD": 8530.123
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7iz.32xlarge",
    "instanceFamily": "r7iz",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.904,
      "monthlyUSD": 8689.92
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7iz.metal-32xl",
    "instanceFamily": "r7iz",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 11.904,
      "monthlyUSD": 8689.92
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9gd.48xlarge",
    "instanceFamily": "m9gd",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 12.0672,
      "monthlyUSD": 8809.056
    }
  },
  {
    "provider": "aws",
    "instanceType": "m9gd.metal-48xl",
    "instanceFamily": "m9gd",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 12.0672,
      "monthlyUSD": 8809.056
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idb.32xlarge",
    "instanceFamily": "m8idb",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "133.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 12.2202,
      "monthlyUSD": 8920.746000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idn.32xlarge",
    "instanceFamily": "m8idn",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 12.2202,
      "monthlyUSD": 8920.746000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "p3.8xlarge",
    "instanceFamily": "p3",
    "vCPU": 32,
    "memoryGiB": 244,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 12.24,
      "monthlyUSD": 8935.2
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7ie.24xlarge",
    "instanceFamily": "i7ie",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 12.4752,
      "monthlyUSD": 9106.895999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7ie.metal-24xl",
    "instanceFamily": "i7ie",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 12.4752,
      "monthlyUSD": 9106.895999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6idn.32xlarge",
    "instanceFamily": "r6idn",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 12.505,
      "monthlyUSD": 9128.650000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "r6idn.metal",
    "instanceFamily": "r6idn",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 12.505,
      "monthlyUSD": 9128.650000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8id.48xlarge",
    "instanceFamily": "m8id",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 12.5299,
      "monthlyUSD": 9146.827
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8id.metal-48xl",
    "instanceFamily": "m8id",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 12.5299,
      "monthlyUSD": 9146.827
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7i.48xlarge",
    "instanceFamily": "r7i",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 12.7008,
      "monthlyUSD": 9271.583999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7i.metal-48xl",
    "instanceFamily": "r7i",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 12.7008,
      "monthlyUSD": 9271.583999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "inf2.48xlarge",
    "instanceFamily": "inf2",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 12.9813,
      "monthlyUSD": 9476.349
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ib.48xlarge",
    "instanceFamily": "c8ib",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.0637,
      "monthlyUSD": 9536.501
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ib.metal-48xl",
    "instanceFamily": "c8ib",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.0637,
      "monthlyUSD": 9536.501
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8in.48xlarge",
    "instanceFamily": "c8in",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.0637,
      "monthlyUSD": 9536.501
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8in.metal-48xl",
    "instanceFamily": "c8in",
    "vCPU": 192,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.0637,
      "monthlyUSD": 9536.501
    }
  },
  {
    "provider": "aws",
    "instanceType": "dl1.24xlarge",
    "instanceFamily": "dl1",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.109,
      "monthlyUSD": 9569.57
    }
  },
  {
    "provider": "aws",
    "instanceType": "f1.16xlarge",
    "instanceFamily": "f1",
    "vCPU": 64,
    "memoryGiB": 976,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.2,
      "monthlyUSD": 9636
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i.48xlarge",
    "instanceFamily": "r8i",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.3363,
      "monthlyUSD": 9735.499
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i.metal-48xl",
    "instanceFamily": "r8i",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.3363,
      "monthlyUSD": 9735.499
    }
  },
  {
    "provider": "aws",
    "instanceType": "x1.32xlarge",
    "instanceFamily": "x1",
    "vCPU": 128,
    "memoryGiB": 1952,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.338,
      "monthlyUSD": 9736.74
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2idn.32xlarge",
    "instanceFamily": "x2idn",
    "vCPU": 128,
    "memoryGiB": 2048,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.338,
      "monthlyUSD": 9736.74
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2idn.metal",
    "instanceFamily": "x2idn",
    "vCPU": 128,
    "memoryGiB": 2048,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.338,
      "monthlyUSD": 9736.74
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2iedn.16xlarge",
    "instanceFamily": "x2iedn",
    "vCPU": 64,
    "memoryGiB": 2048,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.338,
      "monthlyUSD": 9736.74
    }
  },
  {
    "provider": "aws",
    "instanceType": "x1e.16xlarge",
    "instanceFamily": "x1e",
    "vCPU": 64,
    "memoryGiB": 1952,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "10 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.344,
      "monthlyUSD": 9741.119999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6.48xlarge",
    "instanceFamily": "g6",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.3504,
      "monthlyUSD": 9745.792
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8ib.32xlarge",
    "instanceFamily": "r8ib",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "133.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.3888,
      "monthlyUSD": 9773.824
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8in.32xlarge",
    "instanceFamily": "r8in",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.3888,
      "monthlyUSD": 9773.824
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gb.48xlarge",
    "instanceFamily": "m8gb",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.968,
      "monthlyUSD": 10196.64
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gb.metal-24xl",
    "instanceFamily": "m8gb",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.968,
      "monthlyUSD": 10196.64
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gb.metal-48xl",
    "instanceFamily": "m8gb",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.968,
      "monthlyUSD": 10196.64
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gn.48xlarge",
    "instanceFamily": "m8gn",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "600 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.968,
      "monthlyUSD": 10196.64
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8gn.metal-48xl",
    "instanceFamily": "m8gn",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "600 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 13.968,
      "monthlyUSD": 10196.64
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8i.32xlarge",
    "instanceFamily": "x8i",
    "vCPU": 128,
    "memoryGiB": 2048,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 14.0051,
      "monthlyUSD": 10223.723
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gd.48xlarge",
    "instanceFamily": "r8gd",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 14.1082,
      "monthlyUSD": 10298.986
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gd.metal-48xl",
    "instanceFamily": "r8gd",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 14.1082,
      "monthlyUSD": 10298.986
    }
  },
  {
    "provider": "aws",
    "instanceType": "g7.24xlarge",
    "instanceFamily": "g7",
    "vCPU": 96,
    "memoryGiB": 384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "350 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 14.2566,
      "monthlyUSD": 10407.318000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "p2.16xlarge",
    "instanceFamily": "p2",
    "vCPU": 64,
    "memoryGiB": 732,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "20 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 14.4,
      "monthlyUSD": 10512
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7a.48xlarge",
    "instanceFamily": "r7a",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 14.6064,
      "monthlyUSD": 10662.672
    }
  },
  {
    "provider": "aws",
    "instanceType": "r7a.metal-48xl",
    "instanceFamily": "r7a",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 14.6064,
      "monthlyUSD": 10662.672
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idb.32xlarge",
    "instanceFamily": "r8idb",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "133.33 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 15.0061,
      "monthlyUSD": 10954.453
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idn.32xlarge",
    "instanceFamily": "r8idn",
    "vCPU": 128,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 15.0061,
      "monthlyUSD": 10954.453
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6e.24xlarge",
    "instanceFamily": "g6e",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 15.0656,
      "monthlyUSD": 10997.887999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8a.48xlarge",
    "instanceFamily": "r8a",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 15.337,
      "monthlyUSD": 11196.01
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8a.metal-48xl",
    "instanceFamily": "r8a",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 15.337,
      "monthlyUSD": 11196.01
    }
  },
  {
    "provider": "aws",
    "instanceType": "f2.48xlarge",
    "instanceFamily": "f2",
    "vCPU": 192,
    "memoryGiB": 2048,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 15.84,
      "monthlyUSD": 11563.2
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8id.48xlarge",
    "instanceFamily": "r8id",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 15.9667,
      "monthlyUSD": 11655.690999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8id.metal-48xl",
    "instanceFamily": "r8id",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 15.9667,
      "monthlyUSD": 11655.690999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ib.48xlarge",
    "instanceFamily": "m8ib",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 16.0397,
      "monthlyUSD": 11708.981
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ib.metal-48xl",
    "instanceFamily": "m8ib",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 16.0397,
      "monthlyUSD": 11708.981
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8in.48xlarge",
    "instanceFamily": "m8in",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 16.0397,
      "monthlyUSD": 11708.981
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8in.metal-48xl",
    "instanceFamily": "m8in",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 16.0397,
      "monthlyUSD": 11708.981
    }
  },
  {
    "provider": "aws",
    "instanceType": "g5.48xlarge",
    "instanceFamily": "g5",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 16.288,
      "monthlyUSD": 11890.24
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8g.48xlarge",
    "instanceFamily": "i8g",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 16.4736,
      "monthlyUSD": 12025.728000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8g.metal-48xl",
    "instanceFamily": "i8g",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "Up to 100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 16.4736,
      "monthlyUSD": 12025.728000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "g7e.24xlarge",
    "instanceFamily": "g7e",
    "vCPU": 96,
    "memoryGiB": 1024,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "800 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 16.5722,
      "monthlyUSD": 12097.705999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gb.48xlarge",
    "instanceFamily": "r8gb",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 17.4893,
      "monthlyUSD": 12767.189
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gb.metal-24xl",
    "instanceFamily": "r8gb",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 17.4893,
      "monthlyUSD": 12767.189
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gb.metal-48xl",
    "instanceFamily": "r8gb",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 17.4893,
      "monthlyUSD": 12767.189
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gn.48xlarge",
    "instanceFamily": "r8gn",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "600 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 17.4893,
      "monthlyUSD": 12767.189
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8gn.metal-48xl",
    "instanceFamily": "r8gn",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "600 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 17.4893,
      "monthlyUSD": 12767.189
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i.96xlarge",
    "instanceFamily": "c8i",
    "vCPU": 384,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 17.9923,
      "monthlyUSD": 13134.379
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8i.metal-96xl",
    "instanceFamily": "c8i",
    "vCPU": 384,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 17.9923,
      "monthlyUSD": 13134.379
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7i.48xlarge",
    "instanceFamily": "i7i",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 18.121,
      "monthlyUSD": 13228.33
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7i.metal-48xl",
    "instanceFamily": "i7i",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "Up to 100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 18.121,
      "monthlyUSD": 13228.33
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idb.48xlarge",
    "instanceFamily": "m8idb",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 18.3302,
      "monthlyUSD": 13381.046
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idb.metal-48xl",
    "instanceFamily": "m8idb",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 18.3302,
      "monthlyUSD": 13381.046
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idn.48xlarge",
    "instanceFamily": "m8idn",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 18.3302,
      "monthlyUSD": 13381.046
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idn.metal-48xl",
    "instanceFamily": "m8idn",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 18.3302,
      "monthlyUSD": 13381.046
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8g.48xlarge",
    "instanceFamily": "x8g",
    "vCPU": 192,
    "memoryGiB": 3072,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 18.7584,
      "monthlyUSD": 13693.632000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8g.metal-48xl",
    "instanceFamily": "x8g",
    "vCPU": 192,
    "memoryGiB": 3072,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 18.7584,
      "monthlyUSD": 13693.632000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2iedn.24xlarge",
    "instanceFamily": "x2iedn",
    "vCPU": 96,
    "memoryGiB": 3072,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 20.007,
      "monthlyUSD": 14605.11
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8ib.48xlarge",
    "instanceFamily": "r8ib",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 20.0832,
      "monthlyUSD": 14660.736
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8ib.metal-48xl",
    "instanceFamily": "r8ib",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 20.0832,
      "monthlyUSD": 14660.736
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8in.48xlarge",
    "instanceFamily": "r8in",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 20.0832,
      "monthlyUSD": 14660.736
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8in.metal-48xl",
    "instanceFamily": "r8in",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 20.0832,
      "monthlyUSD": 14660.736
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i.96xlarge",
    "instanceFamily": "m8i",
    "vCPU": 384,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 20.3213,
      "monthlyUSD": 14834.549
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8i.metal-96xl",
    "instanceFamily": "m8i",
    "vCPU": 384,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 20.3213,
      "monthlyUSD": 14834.549
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8i.48xlarge",
    "instanceFamily": "x8i",
    "vCPU": 192,
    "memoryGiB": 3072,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 21.0077,
      "monthlyUSD": 15335.621
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8i.metal-48xl",
    "instanceFamily": "x8i",
    "vCPU": 192,
    "memoryGiB": 3072,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "75 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 21.0077,
      "monthlyUSD": 15335.621
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8id.96xlarge",
    "instanceFamily": "c8id",
    "vCPU": 384,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 21.289,
      "monthlyUSD": 15540.970000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8id.metal-96xl",
    "instanceFamily": "c8id",
    "vCPU": 384,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 21.289,
      "monthlyUSD": 15540.970000000001
    }
  },
  {
    "provider": "aws",
    "instanceType": "trn1.32xlarge",
    "instanceFamily": "trn1",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "8x 100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 21.5,
      "monthlyUSD": 15695
    }
  },
  {
    "provider": "aws",
    "instanceType": "p4d.24xlarge",
    "instanceFamily": "p4d",
    "vCPU": 96,
    "memoryGiB": 1152,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "4x 100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 21.9576,
      "monthlyUSD": 16029.047999999999
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idb.48xlarge",
    "instanceFamily": "r8idb",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 22.5091,
      "monthlyUSD": 16431.643
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idb.metal-48xl",
    "instanceFamily": "r8idb",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 22.5091,
      "monthlyUSD": 16431.643
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idn.48xlarge",
    "instanceFamily": "r8idn",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 22.5091,
      "monthlyUSD": 16431.643
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idn.metal-48xl",
    "instanceFamily": "r8idn",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 22.5091,
      "monthlyUSD": 16431.643
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8ge.48xlarge",
    "instanceFamily": "i8ge",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 22.7808,
      "monthlyUSD": 16629.984
    }
  },
  {
    "provider": "aws",
    "instanceType": "i8ge.metal-48xl",
    "instanceFamily": "i8ge",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "arm64"
    ],
    "networkPerformance": "300 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 22.7808,
      "monthlyUSD": 16629.984
    }
  },
  {
    "provider": "aws",
    "instanceType": "p3.16xlarge",
    "instanceFamily": "p3",
    "vCPU": 64,
    "memoryGiB": 488,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 24.48,
      "monthlyUSD": 17870.4
    }
  },
  {
    "provider": "aws",
    "instanceType": "trn1n.32xlarge",
    "instanceFamily": "trn1n",
    "vCPU": 128,
    "memoryGiB": 512,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "16x 100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 24.78,
      "monthlyUSD": 18089.4
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7ie.48xlarge",
    "instanceFamily": "i7ie",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 24.9504,
      "monthlyUSD": 18213.791999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "i7ie.metal-48xl",
    "instanceFamily": "i7ie",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 24.9504,
      "monthlyUSD": 18213.791999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8id.96xlarge",
    "instanceFamily": "m8id",
    "vCPU": 384,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 25.0598,
      "monthlyUSD": 18293.654
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8id.metal-96xl",
    "instanceFamily": "m8id",
    "vCPU": 384,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 25.0598,
      "monthlyUSD": 18293.654
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ib.96xlarge",
    "instanceFamily": "c8ib",
    "vCPU": 384,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 26.1274,
      "monthlyUSD": 19073.002
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8ib.metal-96xl",
    "instanceFamily": "c8ib",
    "vCPU": 384,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 26.1274,
      "monthlyUSD": 19073.002
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8in.96xlarge",
    "instanceFamily": "c8in",
    "vCPU": 384,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "600 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 26.1274,
      "monthlyUSD": 19073.002
    }
  },
  {
    "provider": "aws",
    "instanceType": "c8in.metal-96xl",
    "instanceFamily": "c8in",
    "vCPU": 384,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "600 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 26.1274,
      "monthlyUSD": 19073.002
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i.96xlarge",
    "instanceFamily": "r8i",
    "vCPU": 384,
    "memoryGiB": 3072,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 26.6726,
      "monthlyUSD": 19470.998
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8i.metal-96xl",
    "instanceFamily": "r8i",
    "vCPU": 384,
    "memoryGiB": 3072,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 26.6726,
      "monthlyUSD": 19470.998
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2iedn.32xlarge",
    "instanceFamily": "x2iedn",
    "vCPU": 128,
    "memoryGiB": 4096,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 26.676,
      "monthlyUSD": 19473.48
    }
  },
  {
    "provider": "aws",
    "instanceType": "x2iedn.metal",
    "instanceFamily": "x2iedn",
    "vCPU": 128,
    "memoryGiB": 4096,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 26.676,
      "monthlyUSD": 19473.48
    }
  },
  {
    "provider": "aws",
    "instanceType": "x1e.32xlarge",
    "instanceFamily": "x1e",
    "vCPU": 128,
    "memoryGiB": 3904,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "25 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 26.688,
      "monthlyUSD": 19482.239999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "u-3tb1.56xlarge",
    "instanceFamily": "u-3tb1",
    "vCPU": 224,
    "memoryGiB": 3072,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "50 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 27.3,
      "monthlyUSD": 19929
    }
  },
  {
    "provider": "aws",
    "instanceType": "p4de.24xlarge",
    "instanceFamily": "p4de",
    "vCPU": 96,
    "memoryGiB": 1152,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "4x 100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 27.4471,
      "monthlyUSD": 20036.382999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8i.64xlarge",
    "instanceFamily": "x8i",
    "vCPU": 256,
    "memoryGiB": 4096,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "80 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 28.0102,
      "monthlyUSD": 20447.446
    }
  },
  {
    "provider": "aws",
    "instanceType": "g7.48xlarge",
    "instanceFamily": "g7",
    "vCPU": 192,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "700 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 28.5133,
      "monthlyUSD": 20814.709
    }
  },
  {
    "provider": "aws",
    "instanceType": "g6e.48xlarge",
    "instanceFamily": "g6e",
    "vCPU": 192,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 30.1312,
      "monthlyUSD": 21995.775999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "p3dn.24xlarge",
    "instanceFamily": "p3dn",
    "vCPU": 96,
    "memoryGiB": 768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 31.212,
      "monthlyUSD": 22784.76
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8id.96xlarge",
    "instanceFamily": "r8id",
    "vCPU": 384,
    "memoryGiB": 3072,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 31.9334,
      "monthlyUSD": 23311.381999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8id.metal-96xl",
    "instanceFamily": "r8id",
    "vCPU": 384,
    "memoryGiB": 3072,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 31.9334,
      "monthlyUSD": 23311.381999999998
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ib.96xlarge",
    "instanceFamily": "m8ib",
    "vCPU": 384,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 32.0794,
      "monthlyUSD": 23417.962
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8ib.metal-96xl",
    "instanceFamily": "m8ib",
    "vCPU": 384,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 32.0794,
      "monthlyUSD": 23417.962
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8in.96xlarge",
    "instanceFamily": "m8in",
    "vCPU": 384,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "600 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 32.0794,
      "monthlyUSD": 23417.962
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8in.metal-96xl",
    "instanceFamily": "m8in",
    "vCPU": 384,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "600 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 32.0794,
      "monthlyUSD": 23417.962
    }
  },
  {
    "provider": "aws",
    "instanceType": "g7e.48xlarge",
    "instanceFamily": "g7e",
    "vCPU": 192,
    "memoryGiB": 2048,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "1600 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 33.1443,
      "monthlyUSD": 24195.339
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idb.96xlarge",
    "instanceFamily": "m8idb",
    "vCPU": 384,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 36.6605,
      "monthlyUSD": 26762.165
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idb.metal-96xl",
    "instanceFamily": "m8idb",
    "vCPU": 384,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 36.6605,
      "monthlyUSD": 26762.165
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idn.96xlarge",
    "instanceFamily": "m8idn",
    "vCPU": 384,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "600 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 36.6605,
      "monthlyUSD": 26762.165
    }
  },
  {
    "provider": "aws",
    "instanceType": "m8idn.metal-96xl",
    "instanceFamily": "m8idn",
    "vCPU": 384,
    "memoryGiB": 1536,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "600 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 36.6605,
      "monthlyUSD": 26762.165
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8ib.96xlarge",
    "instanceFamily": "r8ib",
    "vCPU": 384,
    "memoryGiB": 3072,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 40.1664,
      "monthlyUSD": 29321.472
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8ib.metal-96xl",
    "instanceFamily": "r8ib",
    "vCPU": 384,
    "memoryGiB": 3072,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 40.1664,
      "monthlyUSD": 29321.472
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8in.96xlarge",
    "instanceFamily": "r8in",
    "vCPU": 384,
    "memoryGiB": 3072,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "600 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 40.1664,
      "monthlyUSD": 29321.472
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8in.metal-96xl",
    "instanceFamily": "r8in",
    "vCPU": 384,
    "memoryGiB": 3072,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "600 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 40.1664,
      "monthlyUSD": 29321.472
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idb.96xlarge",
    "instanceFamily": "r8idb",
    "vCPU": 384,
    "memoryGiB": 3072,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 45.0182,
      "monthlyUSD": 32863.286
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idb.metal-96xl",
    "instanceFamily": "r8idb",
    "vCPU": 384,
    "memoryGiB": 3072,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 45.0182,
      "monthlyUSD": 32863.286
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idn.96xlarge",
    "instanceFamily": "r8idn",
    "vCPU": 384,
    "memoryGiB": 3072,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "600 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 45.0182,
      "monthlyUSD": 32863.286
    }
  },
  {
    "provider": "aws",
    "instanceType": "r8idn.metal-96xl",
    "instanceFamily": "r8idn",
    "vCPU": 384,
    "memoryGiB": 3072,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "600 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 45.0182,
      "monthlyUSD": 32863.286
    }
  },
  {
    "provider": "aws",
    "instanceType": "u-6tb1.56xlarge",
    "instanceFamily": "u-6tb1",
    "vCPU": 224,
    "memoryGiB": 6144,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 46.4039,
      "monthlyUSD": 33874.847
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8i.96xlarge",
    "instanceFamily": "x8i",
    "vCPU": 384,
    "memoryGiB": 6144,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 48.7444,
      "monthlyUSD": 35583.412
    }
  },
  {
    "provider": "aws",
    "instanceType": "x8i.metal-96xl",
    "instanceFamily": "x8i",
    "vCPU": 384,
    "memoryGiB": 6144,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 48.7444,
      "monthlyUSD": 35583.412
    }
  },
  {
    "provider": "aws",
    "instanceType": "u-6tb1.112xlarge",
    "instanceFamily": "u-6tb1",
    "vCPU": 448,
    "memoryGiB": 6144,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 54.6,
      "monthlyUSD": 39858
    }
  },
  {
    "provider": "aws",
    "instanceType": "p5.48xlarge",
    "instanceFamily": "p5",
    "vCPU": 192,
    "memoryGiB": 2048,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "3200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 55.04,
      "monthlyUSD": 40179.2
    }
  },
  {
    "provider": "aws",
    "instanceType": "u7i-6tb.112xlarge",
    "instanceFamily": "u7i-6tb",
    "vCPU": 448,
    "memoryGiB": 6144,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 62.79,
      "monthlyUSD": 45836.7
    }
  },
  {
    "provider": "aws",
    "instanceType": "p5en.48xlarge",
    "instanceFamily": "p5en",
    "vCPU": 192,
    "memoryGiB": 2048,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "3200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 63.296,
      "monthlyUSD": 46206.08
    }
  },
  {
    "provider": "aws",
    "instanceType": "u7i-8tb.112xlarge",
    "instanceFamily": "u7i-8tb",
    "vCPU": 448,
    "memoryGiB": 8192,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 83.72,
      "monthlyUSD": 61115.6
    }
  },
  {
    "provider": "aws",
    "instanceType": "p6-b200.48xlarge",
    "instanceFamily": "p6-b200",
    "vCPU": 192,
    "memoryGiB": 2048,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "3200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 113.9328,
      "monthlyUSD": 83170.944
    }
  },
  {
    "provider": "aws",
    "instanceType": "u7i-12tb.224xlarge",
    "instanceFamily": "u7i-12tb",
    "vCPU": 896,
    "memoryGiB": 12288,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "100 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 125.5818,
      "monthlyUSD": 91674.714
    }
  },
  {
    "provider": "aws",
    "instanceType": "p6-b300.48xlarge",
    "instanceFamily": "p6-b300",
    "vCPU": 192,
    "memoryGiB": 4096,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "6400 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 142.416,
      "monthlyUSD": 103963.68
    }
  },
  {
    "provider": "aws",
    "instanceType": "u7in-16tb.224xlarge",
    "instanceFamily": "u7in-16tb",
    "vCPU": 896,
    "memoryGiB": 16384,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 180.4756,
      "monthlyUSD": 131747.188
    }
  },
  {
    "provider": "aws",
    "instanceType": "u7in-24tb.224xlarge",
    "instanceFamily": "u7in-24tb",
    "vCPU": 896,
    "memoryGiB": 24576,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 270.7313,
      "monthlyUSD": 197633.849
    }
  },
  {
    "provider": "aws",
    "instanceType": "u7in-32tb.224xlarge",
    "instanceFamily": "u7in-32tb",
    "vCPU": 896,
    "memoryGiB": 32768,
    "architecture": [
      "x86_64"
    ],
    "networkPerformance": "200 Gigabit",
    "region": "us-east-1",
    "pricing": {
      "operatingSystem": "linux",
      "purchaseOption": "on-demand",
      "hourlyUSD": 360.987,
      "monthlyUSD": 263520.51
    }
  }
];
