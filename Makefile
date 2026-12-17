.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1389 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1389 demo
grafico:
	./bin/ara1389 grafico assets/grafico.svg
serve:
	./bin/ara1389 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1389 grafico grafico-check.svg
	diff assets/grafico.svg grafico-check.svg
	rm -f grafico-check.svg
	./bin/ara1389 demo > /dev/null
	./bin/ara1389 design exemplo/elementos.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
