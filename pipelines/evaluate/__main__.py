import argparse

from . import readiness_message

parser = argparse.ArgumentParser(description="AfyaGuide evaluation scaffold")
parser.add_argument("--check", action="store_true", help="check runner readiness")
parser.add_argument("--report", action="store_true", help="check report readiness")
args = parser.parse_args()

print(readiness_message(report=args.report))
